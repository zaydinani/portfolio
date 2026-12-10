"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { site, writingsNav } from "@/lib/site";
import { ThemeToggle } from "./theme-toggle";

// Header links, in order. "Writings" (a dropdown) goes between Products and Contact.
const mainLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/work", label: "Work" },
  { href: "/products", label: "Products" },
] as const;
const contactLink = { href: "/contact", label: "Contact" } as const;
const mobileLinks = [...mainLinks, ...writingsNav, contactLink];

function NavLink({ href, label, active }: { href: string; label: string; active: boolean }) {
  return (
    <Link
      href={href}
      data-active={active}
      aria-current={active ? "page" : undefined}
      className={`link-slide transition-colors hover:text-fg ${active ? "text-fg" : "text-muted"}`}
    >
      {label}
    </Link>
  );
}

export function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false); // Writings dropdown (desktop)
  const [mobileOpen, setMobileOpen] = useState(false); // menu panel (phones and tablets)
  const menuRef = useRef<HTMLDivElement>(null);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  // Close the dropdown on link click, outside click, or Escape.
  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (!menuRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // While the mobile menu is open: lock the page behind it, close on Escape,
  // and close if the screen grows to the desktop layout.
  useEffect(() => {
    if (!mobileOpen) return;
    // Lock <html> only: also locking <body> would make it the scroll box and
    // push the sticky header (and this menu) off screen.
    const root = document.documentElement;
    const prevRoot = root.style.overflow;
    root.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMobileOpen(false);
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onResize = () => desktop.matches && setMobileOpen(false);
    document.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onResize);
    return () => {
      root.style.overflow = prevRoot;
      document.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onResize);
    };
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 bg-bg/70 backdrop-blur-md">
      <nav className="relative mx-auto flex h-[75px] max-w-[1160px] items-center justify-between px-6">
        <Link href="/" className="whitespace-nowrap font-semibold tracking-tight">
          {site.name}
        </Link>

        {/* Desktop */}
        <div className="hidden items-center gap-7 text-sm lg:flex">
          {mainLinks.map((l) => (
            <NavLink key={l.href} {...l} active={isActive(l.href)} />
          ))}

          <div
            ref={menuRef}
            className="relative"
            onMouseEnter={() => setOpen(true)}
            onMouseLeave={() => setOpen(false)}
          >
            <button
              type="button"
              aria-expanded={open}
              aria-haspopup="true"
              onClick={() => setOpen((o) => !o)}
              className={`flex items-center gap-1 transition-colors hover:text-fg ${
                isActive("/writings") ? "text-fg" : "text-muted"
              }`}
            >
              <span className="link-slide" data-active={isActive("/writings")}>
                Writings
              </span>
              <svg
                width="10"
                height="10"
                viewBox="0 0 10 10"
                aria-hidden
                className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`}
              >
                <path d="M2 3.5 5 6.5 8 3.5" fill="none" stroke="currentColor" strokeWidth="1.4" />
              </svg>
            </button>

            <AnimatePresence>
              {open && (
                <motion.div
                  className="absolute right-0 top-full pt-3"
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                >
                  <ul className="w-44 rounded-lg bg-surface/85 p-1.5 ring-1 ring-border-strong backdrop-blur-md">
                    {writingsNav.map((item) => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          onClick={() => setOpen(false)}
                          aria-current={isActive(item.href) ? "page" : undefined}
                          className={`block rounded-md px-3 py-2 transition-colors hover:bg-subtle ${
                            isActive(item.href) ? "text-fg" : "text-fg/75"
                          }`}
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <NavLink {...contactLink} active={isActive(contactLink.href)} />

          <ThemeToggle />
        </div>

        {/* Phones and tablets: theme switch + menu button */}
        <div className="flex items-center gap-3 lg:hidden">
          <ThemeToggle />
          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            onClick={() => setMobileOpen((o) => !o)}
            className="flex h-9 w-9 items-center justify-center rounded-full ring-1 ring-border-strong transition-colors hover:ring-fg/30"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden>
              <path d={mobileOpen ? "M6 6l12 12" : "M4 8h16"} className="transition-all duration-300" />
              <path d={mobileOpen ? "M18 6L6 18" : "M4 16h16"} className="transition-all duration-300" />
            </svg>
          </button>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              id="mobile-menu"
              className="absolute inset-x-0 top-full h-[calc(100dvh-75px)] overflow-y-auto overscroll-contain border-t border-border bg-bg lg:hidden"
              // Unrolls down from the nav's bottom border to cover the screen.
              initial={{ clipPath: "inset(0 0 100% 0)" }}
              animate={{ clipPath: "inset(0 0 0% 0)" }}
              exit={{ clipPath: "inset(0 0 100% 0)" }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <ul className="px-6 py-3">
                {mobileLinks.map((item, i) => (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, transition: { duration: 0.15 } }}
                    transition={{ duration: 0.35, delay: 0.12 + i * 0.035, ease: "easeOut" }}
                  >
                    {item.href === writingsNav[0].href && (
                      <p className="pt-3 pb-1 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">Writings</p>
                    )}
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      className={`block py-3 text-base ${isActive(item.href) ? "text-fg" : "text-muted"} ${
                        item.href.startsWith("/writings/") ? "pl-4 text-[15px]" : ""
                      }`}
                    >
                      <span className="link-slide" data-active={isActive(item.href)}>
                        {item.label}
                      </span>
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
