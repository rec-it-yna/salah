"use client";

import { useState } from "react";
import { MapPin, Phone, Mail, MessageCircle, Clock } from "lucide-react";
import { useLang } from "@/lib/LanguageContext";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);
  const { t } = useLang();
  const c = t.contact;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const body = encodeURIComponent(`${c.name}: ${form.name}\nEmail: ${form.email}\n\n${form.message}`);
    const subject = encodeURIComponent(form.subject || "Contact â€“ Domaine des Grottes");
    window.location.href = `mailto:contact@domainedesgrottes.tn?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <div className="pt-20 bg-[#faf7f2]">
      <section className="relative h-[35vh] flex items-end overflow-hidden">
        <div className="img-placeholder absolute inset-0" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#2c2416]/80 to-transparent" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-12 text-white">
          <p className="text-[#c9935a] text-xs tracking-[0.3em] uppercase mb-3">{c.tag}</p>
          <h1 className="font-['Playfair_Display'] text-5xl font-light">{c.title}</h1>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-14">
          {/* Infos */}
          <div>
            <h2 className="font-['Playfair_Display'] text-3xl mb-4">{c.infoTitle}</h2>
            <div className="divider-left mb-8" />
            <p className="text-[#8c7b6b] leading-relaxed mb-8">{c.infoText}</p>

            <div className="space-y-5">
              {[
                { icon: MapPin, label: c.address, value: c.addressVal, href: undefined },
                { icon: Phone, label: c.phone, value: "+216 00 000 000", href: "tel:+21600000000" },
                { icon: MessageCircle, label: c.whatsapp, value: c.whatsappLink, href: "https://wa.me/21600000000" },
                { icon: Mail, label: c.email, value: "contact@domainedesgrottes.tn", href: "mailto:contact@domainedesgrottes.tn" },
                { icon: Clock, label: c.reception, value: c.receptionVal, href: undefined },
              ].map(({ icon: Icon, label, value, href }) => (
                <div key={label} className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-[#6b7c4e]/10 rounded-full flex items-center justify-center shrink-0">
                    <Icon size={18} className="text-[#6b7c4e]" />
                  </div>
                  <div>
                    <p className="font-medium text-[#2c2416] text-sm mb-0.5">{label}</p>
                    {href ? (
                      <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer"
                        className="text-[#8c7b6b] text-sm hover:text-[#c9935a] transition-colors">
                        {value}
                      </a>
                    ) : (
                      <p className="text-[#8c7b6b] text-sm">{value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 img-placeholder aspect-[16/9] rounded-sm flex items-center justify-center">
              <span className="text-sm opacity-40 italic">{c.mapPlaceholder}</span>
            </div>
          </div>

          {/* Formulaire */}
          <div>
            <h2 className="font-['Playfair_Display'] text-3xl mb-4">{c.formTitle}</h2>
            <div className="divider-left mb-8" />

            {sent ? (
              <div className="bg-[#6b7c4e]/10 border border-[#6b7c4e]/20 p-8 text-center">
                <p className="font-['Playfair_Display'] text-2xl text-[#6b7c4e] mb-2">{c.sentTitle}</p>
                <p className="text-[#8c7b6b] text-sm">{c.sentText}</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs text-[#8c7b6b] uppercase tracking-wide mb-2">
                      {c.name} {c.required}
                    </label>
                    <input type="text" required value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:border-[#6b7c4e] bg-white"
                      placeholder={c.namePlaceholder} />
                  </div>
                  <div>
                    <label className="block text-xs text-[#8c7b6b] uppercase tracking-wide mb-2">
                      {c.emailLabel} {c.required}
                    </label>
                    <input type="email" required value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:border-[#6b7c4e] bg-white"
                      placeholder={c.emailPlaceholder} />
                  </div>
                </div>
                <div>
                  <label className="block text-xs text-[#8c7b6b] uppercase tracking-wide mb-2">{c.subject}</label>
                  <input type="text" value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    className="w-full border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:border-[#6b7c4e] bg-white"
                    placeholder={c.subjectPlaceholder} />
                </div>
                <div>
                  <label className="block text-xs text-[#8c7b6b] uppercase tracking-wide mb-2">
                    {c.message} {c.required}
                  </label>
                  <textarea required rows={6} value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:border-[#6b7c4e] bg-white resize-none"
                    placeholder={c.messagePlaceholder} />
                </div>
                <button type="submit" className="btn-primary w-full">{c.send}</button>
                <p className="text-xs text-[#8c7b6b] text-center">{c.sendNote}</p>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

