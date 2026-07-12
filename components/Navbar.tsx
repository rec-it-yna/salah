"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useLang } from "@/lib/LanguageContext";
import LanguageSwitcher from "./LanguageSwitcher";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { t } = useLang();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "/", label: t.nav.home },
    { href: "/domaine", label: t.nav.domaine },
    { href: "/suites", label: t.nav.suites },
    { href: "/experiences", label: t.nav.experiences },
    { href: "/bien-etre", label: t.nav.bienEtre },
    { href: "/restauration", label: t.nav.restauration },
    { href: "/galerie", label: t.nav.galerie },
    { href: "/contact", label: t.nav.contact },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-[#2c2416]/95 backdrop-blur-sm shadow-lg" : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 flex items-center justify-between h-20">
        {/* Logo */}
        <Link href="/" className="flex flex-col leading-tight">
          <span className="text-white font-['Playfair_Display'] text-xl font-semibold tracking-wide">
            Domaine des Grottes
          </span>
          <span className="text-[#c9935a] text-xs tracking-[0.2em] uppercase font-light">
            {t.nav.tagline}
          </span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden lg:flex items-center gap-6">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className="text-white/90 hover:text-[#c9935a] text-sm tracking-wide transition-colors duration-200"
              >
                {l.label}
              </Link>
            </li>
          ))}
          <li>
            <Link href="/reservation" className="btn-primary text-xs py-2.5 px-5">
              {t.nav.reserver}
            </Link>
          </li>
          <li>
            <LanguageSwitcher />
          </li>
        </ul>

        {/* Mobile: lang + toggle */}
        <div className="lg:hidden flex items-center gap-3">
          <LanguageSwitcher />
          <button
            className="text-white p-1"
            onClick={() => setOpen(!open)}
            aria-label="Menu"
          >
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden bg-[#2c2416] border-t border-white/10">
          <ul className="flex flex-col py-4">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="block px-6 py-3 text-white/90 hover:text-[#c9935a] text-sm tracking-wide transition-colors"
                  onClick={() => setOpen(false)}
                >
                  {l.label}
                </Link>
              </li>
            ))}
            <li className="px-6 pt-3 pb-2">
              <Link
                href="/reservation"
                className="btn-primary text-xs py-2.5 px-5 inline-block"
                onClick={() => setOpen(false)}
              >
                {t.nav.reserver}
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
