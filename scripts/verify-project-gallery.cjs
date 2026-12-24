const assert = require('node:assert/strict');
const fs = require('node:fs');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');

async function checkGrid(page, selector, expected, columns) {
  const tiles = page.locator(`${selector} .project-tile`);
  assert.equal(await tiles.count(), expected);
  const boxes = [];
  for (const tile of await tiles.all()) {
    const img = tile.locator('img');
    await img.scrollIntoViewIfNeeded();
    await img.evaluate(image => image.decode());
    assert(await img.evaluate(image => image.naturalWidth > 100));
    assert.equal(await tile.locator('a, button').count(), 0, 'No nested interactive elements');
    boxes.push(await tile.evaluate(el => ({ x: el.offsetLeft, y: el.offsetTop, width: el.offsetWidth, height: el.offsetHeight })));
  }
  for (let i = 1; i < columns; i++) {
    assert.equal(boxes[i].y, boxes[0].y, 'First-row cards align');
    assert(Math.abs(boxes[i].width - boxes[0].width) <= 1);
    assert.equal(boxes[i].height, boxes[0].height);
  }
  if (expected > columns) assert(boxes[columns].y > boxes[0].y);
}

(async () => {
  fs.mkdirSync('.artifacts/gallery', { recursive: true });
  const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH, headless: true });
  const base = process.env.PREVIEW_URL || 'http://127.0.0.1:3030';
  try {
    for (const width of [1440, 768, 390]) {
      const page = await browser.newPage({ viewport: { width, height: width === 1440 ? 900 : 844 }, reducedMotion: 'reduce' });
      const errors = [];
      page.on('pageerror', error => errors.push(error.message));
      assert.equal((await page.goto(base)).status(), 200);
      await page.locator('#projects img').first().evaluate(image => image.decode());
      await page.screenshot({ path: `.artifacts/gallery/home-${width}.png` });
      const top = await page.locator('#projects .project-tile').first().boundingBox();
      assert(top.y + 150 < page.viewportSize().height, 'Project imagery is visible in the first viewport');
      const sectionOrder = await page.locator('main > section').evaluateAll(sections => sections.map(section => section.id));
      assert.deepEqual(sectionOrder.slice(0, 3), ['top', 'projects', 'experience']);
      assert.equal(await page.locator('#research, #experience canvas, #experience video').count(), 0);
      const cols = width >= 1024 ? 3 : width >= 640 ? 2 : 1;
      await checkGrid(page, '#projects', 8, cols);
      assert.equal(await page.locator('#projects iframe, #projects canvas').count(), 0);
      assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
      for (const [label, count] of [['Mechanical', 4], ['Electrical', 4], ['Robotics', 1], ['Aerospace', 2], ['All', 8]]) {
        const filter = page.getByRole('button', { name: label, exact: true });
        await filter.focus();
        await page.keyboard.press('Enter');
        await page.waitForFunction(expected => document.querySelectorAll('#projects .project-tile').length === expected, count);
        assert.equal(await filter.getAttribute('aria-pressed'), 'true');
        assert.equal(await page.locator('#projects').getByRole('status').innerText(), `${count} ${count === 1 ? 'project' : 'projects'}`);
      }
      const details = page.locator('#experience details').first();
      await details.locator('summary').focus();
      await page.keyboard.press('Enter');
      assert(await details.evaluate(element => element.open));
      await page.keyboard.press('Enter');
      assert(!(await details.evaluate(element => element.open)));
      if (width < 1024) {
        await page.getByRole('button', { name: 'Open menu', exact: true }).click();
        assert.equal(await page.locator('#mobile-navigation a').first().innerText(), 'Projects');
        await page.keyboard.press('Escape');
        assert.equal(await page.getByRole('button', { name: 'Open menu', exact: true }).getAttribute('aria-expanded'), 'false');
      }

      const engineering = await page.locator('#projects .project-tile').evaluateAll(items => items.map(item => item.getAttribute('href')));
      for (const href of engineering) {
        const response = await page.goto(`${base}${href}`);
        assert.equal(response.status(), 200, href);
        assert.equal(await page.getByRole('heading', { level: 1 }).count(), 1, href);
        assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), href);
      }
      await page.goto(`${base}/electrical/pocket-rhythm`);
      assert.equal(await page.getByRole('heading', { level: 1 }).innerText(), 'Chiikawa Drum/Band Kit');
      assert.equal(await page.locator('iframe').getAttribute('src'), 'https://www.youtube-nocookie.com/embed/AWa8mhPWLdY');
      assert.equal(await page.getByRole('link', { name: 'Watch on YouTube', exact: true }).getAttribute('href'), 'https://www.youtube.com/shorts/AWa8mhPWLdY');
      await page.locator('main img').first().evaluate(image => image.decode());
      assert.match(await page.locator('main').innerText(), /FreeRTOS/);
      assert.match(await page.locator('main').innerText(), /30-pin ESP32-WROOM/);
      assert.match(await page.locator('main').innerText(), /not 4,096 physical button tests/);
      assert(!/ESP32-S3|hardware testing pending/.test(await page.locator('main').innerText()));
      await page.screenshot({ path: `.artifacts/gallery/pocket-rhythm-${width}.png`, fullPage: true });
      await page.getByRole('link', { name: 'Back to electrical projects', exact: true }).click();
      await page.waitForURL(`${base}/electrical`);
      await checkGrid(page, '#projects', 8, cols);
      await page.getByRole('link', { name: 'View Chiikawa Drum/Band Kit', exact: true }).focus();
      await page.keyboard.press('Enter');
      await page.waitForURL(`${base}/electrical/pocket-rhythm?from=electrical`);
      await page.goto(`${base}/electrical/m-pulse`);
      assert.equal(await page.locator('iframe').getAttribute('src'), 'https://www.youtube-nocookie.com/embed/55zEvNPtlSM');
      assert.equal((await page.goto(`${base}/electrical/not-a-project`)).status(), 404);
      assert.deepEqual(errors, []);
      await page.close();
      console.log(`PASS ${width}: projects above fold, all filters, aligned galleries, images, eight routes, keyboard navigation, both demos, and 404`);
    }
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
