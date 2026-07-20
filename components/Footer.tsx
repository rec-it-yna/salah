"use client";

import Link from "next/link";
import { MapPin, Phone, Mail, MessageCircle } from "lucide-react";
import { useLang } from "@/lib/LanguageContext";

export default function Footer() {
  const { t } = useLang();

  const navLinks = [
    [t.footer.links.domaine, "/domaine"],
    [t.footer.links.appartements, "/appartements"],
    [t.footer.links.experiences, "/experiences"],
    [t.footer.links.bienEtre, "/bien-etre"],
    [t.footer.links.restauration, "/restauration"],
    [t.footer.links.galerie, "/galerie"],
    [t.footer.links.reservation, "/reservation"],
    [t.footer.links.contact, "/contact"],
  ];

  return (
    <footer className="bg-[#2c2416] text-white/80">
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-3 gap-12">
        {/* Brand */}
        <div>
          <h3 className="text-white font-['Playfair_Display'] text-2xl mb-1">
            Domaine des Grottes
          </h3>
          <p className="text-[#c9935a] text-xs tracking-[0.2em] uppercase mb-4">
            Latrach · Hammamet
          </p>
          <p className="text-sm leading-relaxed text-white/60">{t.footer.desc}</p>
        </div>

        {/* Navigation */}
        <div>
          <h4 className="text-white text-sm tracking-[0.15em] uppercase mb-5">{t.footer.nav}</h4>
          <ul className="space-y-2.5">
            {navLinks.map(([label, href]) => (
              <li key={href}>
                <Link href={href} className="text-sm text-white/60 hover:text-[#c9935a] transition-colors">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-white text-sm tracking-[0.15em] uppercase mb-5">{t.footer.contact}</h4>
          <ul className="space-y-4">
            <li className="flex items-start gap-3 text-sm text-white/60">
              <MapPin size={16} className="text-[#c9935a] mt-0.5 shrink-0" />
              <span>{t.footer.address}</span>
            </li>
            <li className="flex items-center gap-3 text-sm text-white/60">
              <Phone size={16} className="text-[#c9935a] shrink-0" />
              <a href="tel:+21600000000" className="hover:text-[#c9935a] transition-colors">
                +216 00 000 000
              </a>
            </li>
            <li className="flex items-center gap-3 text-sm text-white/60">
              <MessageCircle size={16} className="text-[#c9935a] shrink-0" />
              <a
                href="https://wa.me/21600000000"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#c9935a] transition-colors"
              >
                {t.footer.whatsapp}
              </a>
            </li>
            <li className="flex items-center gap-3 text-sm text-white/60">
              <Mail size={16} className="text-[#c9935a] shrink-0" />
              <a href="mailto:contact@domainedesgrottes.tn" className="hover:text-[#c9935a] transition-colors">
                contact@domainedesgrottes.tn
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-5 text-center text-xs text-white/30">
        © {new Date().getFullYear()} Domaine des Grottes — {t.footer.rights}
      </div>
    </footer>
  );
}
