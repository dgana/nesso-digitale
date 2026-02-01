"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Container from "../ui/container";

const navItems = [
  { label: "Home", href: "#" },
  { label: "Servizi", href: "#servizi" },
  { label: "Settori", href: "#progetti" },
  { label: "Metodo dilavaro", href: "#metodo" },
  { label: "Chi siamo", href: "#chi-siamo" },
];

type NavItem = (typeof navItems)[number];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState("#");
  const lockedRef = useRef(false);
  const resyncTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const focusRing = "focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2";
  const desktopItemBase = `block px-4 py-2 text-sm rounded-full transition-colors ${focusRing}`;
  const mobileItemBase = `block px-4 py-3 text-gray-600 hover:text-black hover:bg-gray-50 rounded-lg transition-colors ${focusRing}`;
  const contactDesktop = `hidden md:inline-flex h-[34px] items-center gap-[10px] border border-primary text-primary px-[26px] py-[9px] rounded-[24px] hover:bg-primary/5 transition-colors font-normal text-md ${focusRing}`;
  const contactMobile = `block mx-4 mt-4 text-center border border-primary text-primary px-5 py-3 rounded-full hover:bg-primary/5 transition-colors ${focusRing}`;

  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash || "#";
      setActiveHref(hash);
    };

    syncFromHash();

    const onHashChange = () => {
      if (lockedRef.current) return;
      syncFromHash();
    };

    window.addEventListener("hashchange", onHashChange);

    const sectionIds = navItems
      .map((item) => item.href)
      .filter((href) => href.startsWith("#") && href !== "#")
      .map((href) => href.slice(1));

    const visibleRatios = new Map<string, number>();
    const getBestVisible = () => {
      let bestId: string | null = null;
      let bestRatio = 0;
      visibleRatios.forEach((ratio, id) => {
        if (ratio > bestRatio) {
          bestRatio = ratio;
          bestId = id;
        }
      });
      return bestId;
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (lockedRef.current) return;

        for (const entry of entries) {
          const id = (entry.target as HTMLElement).id;
          visibleRatios.set(id, entry.isIntersecting ? entry.intersectionRatio : 0);
        }

        if (window.scrollY < 200) {
          setActiveHref("#");
          return;
        }

        const bestId = getBestVisible();
        if (bestId) setActiveHref(`#${bestId}`);
      },
      {
        root: null,
        threshold: [0.15, 0.25, 0.5, 0.75],
        rootMargin: "-96px 0px -55% 0px",
      }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    const handleScroll = () => {
      if (lockedRef.current) return;
      if (window.scrollY < 200) setActiveHref("#");
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("hashchange", onHashChange);
      window.removeEventListener("scroll", handleScroll);
      observer.disconnect();
      if (resyncTimeoutRef.current) {
        clearTimeout(resyncTimeoutRef.current);
        resyncTimeoutRef.current = null;
      }
    };
  }, []);

  const handleNavClick = (href: string) => {
    setActiveHref(href);

    lockedRef.current = true;
    if (resyncTimeoutRef.current) clearTimeout(resyncTimeoutRef.current);

    resyncTimeoutRef.current = setTimeout(() => {
      lockedRef.current = false;
      const hash = window.location.hash || "#";
      setActiveHref(hash);
    }, 750);
  };

  const renderDesktopItem = (item: NavItem) => {
    const isActive = activeHref === item.href;
    const itemClass = `${desktopItemBase} ${
      isActive ? "text-black font-medium pl-6" : "text-gray-500 hover:text-black"
    }`;

    return (
      <li key={item.label} className="relative">
        {isActive && (
          <span className="absolute left-3 top-1/2 -translate-y-1/2 w-1 h-1 bg-black rounded-full" />
        )}
        <Link href={item.href} onClick={() => handleNavClick(item.href)} className={itemClass}>
          {item.label}
        </Link>
      </li>
    );
  };

  const renderMobileItem = (item: NavItem) => (
    <li key={item.label} role="none">
      <Link
        href={item.href}
        className={mobileItemBase}
        role="menuitem"
        onClick={() => {
          handleNavClick(item.href);
          setMobileMenuOpen(false);
        }}
      >
        {item.label}
      </Link>
    </li>
  );

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm">
      <Container>
        <nav
          className="flex items-center justify-between py-4 md:py-6"
          role="navigation"
          aria-label="Main navigation"
        >
          <Link href="/" className="flex items-center gap-2" aria-label="Nesso Digitale Home">
            <Image src="/logo.svg" alt="logo" height={45} width={192} />
          </Link>

          <ul className="hidden md:flex md:h-[45px] items-center gap-[10px] bg-gray-100 px-[31px] py-[12px] rounded-[24px]">
            {navItems.map(renderDesktopItem)}
          </ul>

          <div className="flex items-center gap-4">
            <Link
              href="#contatti"
              className={contactDesktop}
            >
              Contatti
            </Link>

            <button
              type="button"
              className="md:hidden p-2 text-gray-600 hover:text-black focus:outline-none focus:ring-2 focus:ring-primary rounded-lg"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-menu"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </nav>
      </Container>

      {mobileMenuOpen && (
        <div
          id="mobile-menu"
          className="md:hidden border-t border-gray-100 py-4"
          role="menu"
        >
          <ul className="space-y-1">
            {navItems.map(renderMobileItem)}
            <li role="none">
              <Link
                href="#contatti"
                className={contactMobile}
                role="menuitem"
                onClick={() => setMobileMenuOpen(false)}
              >
                Contatti
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}