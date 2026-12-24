"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { visibility } from "@/data/visibility";

const NAV_LINKS = ([
  ["Projects", "#projects"],
  ["Experience", "#experience"],
  ["About", "#about"],
  ["Skills", "#skills"],
  ["Resume", "#resume"],
  ["Contact", "#contact"],
] as const).filter(([label]) => label !== "Resume" || visibility.resume);

const SECTION_IDS = NAV_LINKS.filter(([, href]) => href.startsWith("#")).map(([, href]) => href.slice(1));

const PORTFOLIOS = [
  ["/", "General portfolio"],
  ["/mechanical", "Mechanical Engineering"],
  ["/electrical", "Electrical Engineering"],
  ["/robotics", "Robotics Engineering"]
] as const;

function PortfolioSwitcher() {
  const path = usePathname();
  const menu = useRef<HTMLDetailsElement>(null);
  function close() {
    if (menu.current) menu.current.open = false;
  }
  return (
    <details ref={menu} className="group relative" onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget)) close();
    }} onKeyDown={event => {
      if (event.key === "Escape") {
        close();
        menu.current?.querySelector("summary")?.focus();
      }
    }}>
      <summary className="flex cursor-pointer list-none items-center gap-1 text-sm font-medium text-primary [&::-webkit-details-marker]:hidden">
        Portfolios <ChevronDown size={16} aria-hidden className="group-open:rotate-180" />
      </summary>
      <div className="absolute -left-10 top-full w-60 rounded-lg border bg-background p-1 shadow-lg sm:left-0">
        {PORTFOLIOS.map(([href, label]) => (
          <Link key={href} href={href} onClick={close} aria-current={path === href ? "page" : undefined}
            className="block rounded px-3 py-3 text-sm hover:bg-muted aria-[current=page]:bg-muted aria-[current=page]:font-semibold aria-[current=page]:text-primary">
            {label}
          </Link>
        ))}
      </div>
    </details>
  );
}

function useActiveSection() {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(`#${entry.target.id}`);
          }
        }
      },
      { threshold: 0, rootMargin: "-20% 0px -30% 0px" }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return active;
}

export function SiteHeader() {
  const active = useActiveSection();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setMenuOpen(false); menuButton.current?.focus(); }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  // Close mobile menu when route changes (hash navigation)
  useEffect(() => {
    const close = () => setMenuOpen(false);
    window.addEventListener("hashchange", close);
    return () => window.removeEventListener("hashchange", close);
  }, []);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
        <nav className="section-shell flex h-16 items-center justify-between gap-4">
          {/* Logo */}
          <Link className="group flex items-center gap-3" href="/" aria-label="David Liu home">
            <span className="grid h-10 w-10 place-items-center font-semibold">
              <span className="relative text-primary">
                DL
              </span>
            </span>
            <span className="hidden text-sm font-semibold sm:block">David Liu</span>
          </Link>
          <div className="mr-auto border-l pl-4"><PortfolioSwitcher /></div>

          {/* Desktop nav */}
          <div className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map(([label, href]) => {
              const isActive = active === href;
              return (
                <Link
                  key={href}
                  href={href}
                  className={cn(
                    "relative rounded-lg px-3 py-2 text-sm font-medium transition",
                    isActive
                      ? "bg-primary/12 text-primary"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  )}
                >
                  {label}
                  {isActive && (
                    <span className="absolute inset-x-3 -bottom-px h-[2px] rounded-full bg-primary" />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Hamburger — mobile only */}
          <button
            ref={menuButton}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="grid h-11 w-11 place-items-center rounded-lg border border-transparent transition hover:border-border hover:bg-muted lg:hidden"
            onClick={() => setMenuOpen((o) => !o)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>
      </header>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-navigation"
            className="fixed inset-x-0 top-16 z-30 max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-white/[0.06] bg-background/95 backdrop-blur-lg lg:hidden"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
          >
            <nav className="section-shell flex flex-col py-4">
              {NAV_LINKS.map(([label, href]) => {
                const isActive = active === href;
                return (
                  <Link
                    key={href}
                    href={href}
                    className={cn(
                      "flex items-center justify-between border-b border-border/50 py-4 text-base font-semibold transition last:border-0",
                      isActive ? "text-primary" : "text-foreground hover:text-primary"
                    )}
                    onClick={() => setMenuOpen(false)}
                  >
                    {label}
                    {isActive && (
                      <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                    )}
                  </Link>
                );
              })}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
