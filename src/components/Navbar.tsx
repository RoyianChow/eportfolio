"use client";

import { navItems, profile } from "@/data/portfolio";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const sectionIds = ["home", ...navItems.map((item) => item.href.replace(/^#/, ""))];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const mobileNavigationRef = useRef<HTMLDivElement>(null);
  const restoreMenuButtonFocusRef = useRef(false);

  useEffect(() => {
    let animationFrame = 0;

    const updateActiveSection = () => {
      animationFrame = 0;
      const marker = window.scrollY + Math.min(window.innerHeight * 0.32, 240);
      let currentSection = sectionIds[0];

      for (const sectionId of sectionIds) {
        const section = document.getElementById(sectionId);

        if (!section) continue;
        if (section.getBoundingClientRect().top + window.scrollY > marker) break;

        currentSection = sectionId;
      }

      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
        currentSection = sectionIds.at(-1) ?? currentSection;
      }

      setActiveSection((section) =>
        section === currentSection ? section : currentSection,
      );
    };

    const scheduleActiveSectionUpdate = () => {
      if (animationFrame) return;
      animationFrame = window.requestAnimationFrame(updateActiveSection);
    };

    updateActiveSection();
    window.addEventListener("scroll", scheduleActiveSectionUpdate, { passive: true });
    window.addEventListener("resize", scheduleActiveSectionUpdate);

    return () => {
      window.removeEventListener("scroll", scheduleActiveSectionUpdate);
      window.removeEventListener("resize", scheduleActiveSectionUpdate);
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) {
      if (restoreMenuButtonFocusRef.current) {
        restoreMenuButtonFocusRef.current = false;
        window.requestAnimationFrame(() => menuButtonRef.current?.focus());
      }

      return;
    }

    const previousOverflow = document.body.style.overflow;
    const previousPaddingRight = document.body.style.paddingRight;
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    const focusFrame = window.requestAnimationFrame(() => {
      mobileNavigationRef.current?.querySelector<HTMLAnchorElement>("a[href]")?.focus();
    });

    document.body.style.overflow = "hidden";
    if (scrollbarWidth > 0) document.body.style.paddingRight = `${scrollbarWidth}px`;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;

      event.preventDefault();
      restoreMenuButtonFocusRef.current = true;
      setMenuOpen(false);
    };

    const desktopBreakpoint = window.matchMedia("(min-width: 64rem)");
    const closeAtDesktopBreakpoint = (event: MediaQueryListEvent) => {
      if (!event.matches) return;

      restoreMenuButtonFocusRef.current = false;
      setMenuOpen(false);
    };

    window.addEventListener("keydown", closeOnEscape);
    desktopBreakpoint.addEventListener("change", closeAtDesktopBreakpoint);

    return () => {
      window.cancelAnimationFrame(focusFrame);
      window.removeEventListener("keydown", closeOnEscape);
      desktopBreakpoint.removeEventListener("change", closeAtDesktopBreakpoint);
      document.body.style.overflow = previousOverflow;
      document.body.style.paddingRight = previousPaddingRight;
    };
  }, [menuOpen]);

  return (
    <header className="site-nav" data-active-section={activeSection}>
      <nav className="shell flex h-[72px] items-center justify-between" aria-label="Primary navigation">
        <a
          href="#home"
          className={`group flex items-center gap-3${
            activeSection === "home" ? " brand-home-link--active" : ""
          }`}
          aria-label="Royian Chowdhury, home"
          aria-current={activeSection === "home" ? "location" : undefined}
        >
          <span className="brand-mark" aria-hidden="true">
            RC
          </span>
          <span className="hidden sm:block">
            <span className="block text-sm font-extrabold tracking-[-0.02em] text-white">
              {profile.name}
            </span>
            <span className="mt-0.5 block font-mono text-[10px] uppercase tracking-[0.18em] text-slate-400">
              Frontend Developer
            </span>
          </span>
        </a>

        <div className="hidden items-center gap-7 lg:flex">
          {navItems.slice(0, -1).map((item) => {
            const isActive = activeSection === item.href.replace(/^#/, "");

            return (
              <a
                key={item.href}
                href={item.href}
                className={`nav-link${isActive ? " nav-link--active" : ""}`}
                aria-current={isActive ? "location" : undefined}
              >
                {item.label}
              </a>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <a
            href={`mailto:${profile.email}`}
            className="button button--nav hidden sm:inline-flex"
          >
            Let&apos;s talk
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>

          <button
            ref={menuButtonRef}
            type="button"
            className="nav-menu-button lg:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => {
              restoreMenuButtonFocusRef.current = menuOpen;
              setMenuOpen((open) => !open);
            }}
          >
            {menuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {menuOpen ? (
        <div ref={mobileNavigationRef} id="mobile-navigation" className="mobile-nav lg:hidden">
          <div className="shell py-4">
            <div className="grid gap-1">
              {navItems.map((item) => {
                const isActive = activeSection === item.href.replace(/^#/, "");

                return (
                  <a
                    key={item.href}
                    href={item.href}
                    className={`mobile-nav-link${isActive ? " mobile-nav-link--active" : ""}`}
                    aria-current={isActive ? "location" : undefined}
                    onClick={() => {
                      restoreMenuButtonFocusRef.current = false;
                      setMenuOpen(false);
                    }}
                  >
                    {item.label}
                    <span aria-hidden="true">↗</span>
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
