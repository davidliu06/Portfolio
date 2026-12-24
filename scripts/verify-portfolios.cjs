const assert = require('node:assert/strict');
const fs = require('node:fs');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');

const views = [
  ['mechanical', 'Mechanical Engineering', ['formula-sae-chassis-jig', 'autonomous-underwater-vehicle', 'aerodynamic-nose-cones'], 'Mechanical Engineering', 'MRP Solutions'],
  ['electrical', 'Electrical Engineering', ['pocket-rhythm', 'm-pulse', 'pcb-business-card'], 'Electronics', 'MRP Solutions'],
  ['robotics', 'Robotics Engineering', ['autonomous-underwater-vehicle', 'formula-sae-chassis-jig', 'pocket-rhythm'], 'Robotics', 'MuddSub / Harvey Mudd RoboSub Team']
];

(async () => {
  const base = process.env.PREVIEW_URL || 'http://127.0.0.1:3030';
  const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH });
  try {
    for (const width of [1440, 768, 390]) {
      const page = await browser.newPage({ viewport: { width, height: 860 }, reducedMotion: 'reduce' });
      const errors = [];
      page.on('pageerror', error => errors.push(error.message));
      await page.goto(base);
      const pdf = '/resume/david-liu-engineering.pdf';
      assert.equal(await page.locator('#top [download]').getAttribute('href'), pdf);
      assert.equal(await page.locator('#resume iframe').getAttribute('src'), pdf + '#toolbar=1&navpanes=0');
      for (const [key, title, firstThree, skill, team] of views) {
        const route = '/' + key;
        await page.locator('header summary').click();
        await page.getByRole('link', { name: title, exact: true }).click();
        await page.waitForURL(base + route);
        assert.equal(await page.title(), 'David Liu | ' + title);
        assert.equal(await page.locator('.intro-description').innerText(), title);
        assert.match(await page.locator('.intro-kicker').innerText(), /B.S. Engineering/);
        const tiles = page.locator('#projects article');
        assert.equal(await tiles.count(), 8);
        assert.deepEqual(await tiles.evaluateAll(items => items.slice(0, 3).map(item => item.id)), firstThree);
        assert.equal(await page.locator('#experience article h3').first().innerText(), team);
        assert.equal(await page.locator('#skills h3').first().innerText(), skill);
        assert.equal(await page.locator('#resume iframe').getAttribute('src'), pdf + '#toolbar=1&navpanes=0');
        assert.equal(await page.locator('#resume [download]').getAttribute('href'), pdf);
        const file = page.waitForEvent('download');
        await page.locator('#top [download]').click();
        assert(fs.readFileSync(await (await file).path()).equals(fs.readFileSync('public' + pdf)));
        assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
        await tiles.first().locator('img').evaluate(img => img.decode());
        await page.screenshot({ path: `.artifacts/${key}-${width}.png` });
        for (const id of [firstThree[0], key === 'electrical' ? 'autonomous-underwater-vehicle' : 'pocket-rhythm']) {
          const tile = page.locator('#' + id + ' a');
          const href = await tile.getAttribute('href');
          assert(href.endsWith('?from=' + key));
          await tile.click();
          await page.waitForURL(base + href);
          if (href.startsWith('/electrical/')) {
            await page.getByRole('link', { name: 'Back to ' + key + ' projects' }).click();
          } else {
            await page.getByRole('button', { name: 'Back to projects' }).first().click();
          }
          await page.waitForURL(base + route + '#projects');
        }
      }
      assert.deepEqual(errors, []);
      console.log('PASS', width, 'all three portfolios, resume previews and downloads, ordering, return navigation');
      await page.close();
    }
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
