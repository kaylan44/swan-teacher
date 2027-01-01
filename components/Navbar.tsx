"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useLanguage } from "@/lib/LanguageContext";
import { WHATSAPP_LINK, WHATSAPP_MESSAGE } from "@/lib/constants";
import { trackFreeTrial } from "@/lib/analytics";
import { useSiteData } from "@/lib/SiteDataContext";
import LanguageSwitcher from "./LanguageSwitcher";

export default function Navbar() {
  const { t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const site = useSiteData();
  const whatsappLink = site?.whatsappNumber
    ? `https://wa.me/${site.whatsappNumber}?text=${WHATSAPP_MESSAGE}`
    : WHATSAPP_LINK;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { href: "#about", label: t.nav.about },
    { href: "#lessons", label: t.nav.lessons },
    { href: "#pricing", label: t.nav.pricing },
    { href: "#testimonials", label: t.nav.testimonials },
    { href: "#personal", label: t.nav.personal },
    { href: "#contact", label: t.nav.contact },
  ];

  // Links kept visible outside the hamburger menu on small screens
  const quickLinks = navLinks.filter(({ href }) =>
    ["#pricing", "#testimonials"].includes(href)
  );

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-sm shadow-sm border-b border-neutral-100"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a
            href="#"
            className="font-display font-semibold text-xl text-neutral-900 hover:text-primary-600 transition-colors"
          >
            Swan
            <span className="text-primary-600">.</span>
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map(({ href, label }) => (
              <a
                key={href}
                href={href}
                className="text-sm text-neutral-600 hover:text-neutral-900 font-medium transition-colors"
              >
                {label}
              </a>
            ))}
          </nav>

          {/* Right side */}
          <div className="hidden md:flex items-center gap-3">
            <LanguageSwitcher />
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary text-sm py-2 px-4"
              onClick={() => trackFreeTrial("navbar_desktop")}
            >
              {t.nav.cta} ✨
            </a>
          </div>

          {/* Mobile: quick links (when they fit), languages, hamburger */}
          <div className="md:hidden flex items-center gap-1 sm:gap-3">
            <nav className="hidden sm:flex items-center gap-5 mr-2">
              {quickLinks.map(({ href, label }) => (
                <a
                  key={href}
                  href={href}
                  onClick={() => setMenuOpen(false)}
                  className="text-sm text-neutral-600 hover:text-neutral-900 font-medium transition-colors"
                >
                  {label}
                </a>
              ))}
            </nav>
            <LanguageSwitcher />
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="flex flex-col gap-1.5 p-2 rounded-lg hover:bg-neutral-100 transition-colors"
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
            >
              <span
                className={`block w-5 h-0.5 bg-neutral-700 transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""}`}
              />
              <span
                className={`block w-5 h-0.5 bg-neutral-700 transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`}
              />
              <span
                className={`block w-5 h-0.5 bg-neutral-700 transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`}
              />
            </button>
          </div>
        </div>

        {/* Phones: quick links on their own slim row */}
        <nav className="sm:hidden flex h-10 border-t border-neutral-200/60">
          {quickLinks.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              onClick={() => setMenuOpen(false)}
              className="flex-1 flex items-center justify-center text-sm text-neutral-600 hover:text-primary-600 font-medium transition-colors"
            >
              {label}
            </a>
          ))}
        </nav>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden bg-white border-t border-neutral-100 py-4 px-2 space-y-1 shadow-lg rounded-b-2xl">
            {navLinks.map(({ href, label }) => (
              <a
                key={href}
                href={href}
                onClick={() => setMenuOpen(false)}
                className="block px-3 py-2 text-neutral-700 hover:text-primary-600 hover:bg-primary-50 rounded-lg font-medium transition-colors"
              >
                {label}
              </a>
            ))}
            <div className="pt-3 border-t border-neutral-100 flex flex-col gap-2 px-3">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary text-sm w-full text-center" onClick={() => trackFreeTrial("navbar_mobile")}
              >
                {t.nav.cta} ✨
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
