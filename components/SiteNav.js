"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import ContactButtons from "@/components/ContactButtons";
import "@/styles/site-nav.css";

const LINKS = [
  { label: "Home", href: "/", page: "home" },
  { label: "Plan your visit", href: "/plan-your-visit/", page: "plan" },
  { label: "Gallery", href: "/gallery/", page: "gallery" },
  { label: "Blogs", href: "/blogs/", page: "blogs" },
];

/**
 * The home page navbar, used on every public page.
 * - variant "overlay": fixed over a photo hero, transparent until the page scrolls (home, plan your visit)
 * - variant "solid":   sticky at the top and always solid green (pages without a photo hero)
 * Also adds the floating contact buttons at the bottom right.
 * On phones the links move into a menu opened with the ☰ button.
 */
export default function SiteNav({ variant = "solid", current }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (variant !== "overlay") return;
    const update = () => setScrolled(window.scrollY > 40);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [variant]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e) => e.key === "Escape" && setMenuOpen(false);
    const onResize = () => window.innerWidth >= 768 && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [menuOpen]);

  const className = [
    "gg-sitenav",
    variant === "solid" ? "gg-sitenav--solid" : "",
    scrolled || menuOpen ? "is-scrolled" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <>
      <header className={className}>
        <nav className="gg-sitenav__bar" aria-label="Main">
          <a href="/" className="gg-sitenav__logo" aria-label="GOGOCamping home">
            <b>GOGO</b>
            <span>Camping</span>
          </a>
          <div className="gg-sitenav__right">
            <div className="gg-sitenav__links">
              {LINKS.map((link) => (
                <a key={link.href} href={link.href} aria-current={current === link.page ? "page" : undefined}>
                  {link.label}
                </a>
              ))}
            </div>
            <a href="/book/" className="gg-sitenav__cta">
              <span>Reserve your camp</span>
              <ArrowUpRight aria-hidden="true" />
            </a>
            <button
              type="button"
              className="gg-sitenav__menu-btn"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="gg-sitenav-menu"
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
            </button>
          </div>
        </nav>

        <div id="gg-sitenav-menu" className="gg-sitenav__menu" hidden={!menuOpen}>
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              aria-current={current === link.page ? "page" : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          {/* on phones the Reserve button lives in this menu instead of the bar */}
          <a href="/book/" className="gg-sitenav__cta gg-sitenav__cta--menu" onClick={() => setMenuOpen(false)}>
            <span>Reserve your camp</span>
            <ArrowUpRight aria-hidden="true" />
          </a>
        </div>
      </header>
      <ContactButtons compact={variant === "overlay" && !scrolled} />
    </>
  );
}
