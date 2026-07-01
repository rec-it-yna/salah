"use client";

import { useState } from "react";
import { MapPin, Phone, Mail, MessageCircle, Clock } from "lucide-react";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const body = encodeURIComponent(
      `Nom: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    );
    const subject = encodeURIComponent(form.subject || "Contact – Domaine des Grottes");
    window.location.href = `mailto:contact@domainedesgrottes.tn?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <div className="pt-20 bg-[#faf7f2]">
      {/* Hero */}
      <section className="relative h-[35vh] flex items-end overflow-hidden">
        <div className="img-placeholder absolute inset-0" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#2c2416]/80 to-transparent" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-12 text-white">
          <p className="text-[#c9935a] text-xs tracking-[0.3em] uppercase mb-3">Nous contacter</p>
          <h1 className="font-['Playfair_Display'] text-5xl font-light">
            Notre équipe est à votre écoute
          </h1>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-14">
          {/* Infos contact */}
          <div>
            <h2 className="font-['Playfair_Display'] text-3xl mb-4">Informations</h2>
            <div className="divider-left mb-8" />
            <p className="text-[#8c7b6b] leading-relaxed mb-8">
              Notre équipe est à votre écoute pour organiser votre séjour et répondre
              à toutes vos questions.
            </p>

            <div className="space-y-5">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-[#6b7c4e]/10 rounded-full flex items-center justify-center shrink-0">
                  <MapPin size={18} className="text-[#6b7c4e]" />
                </div>
                <div>
                  <p className="font-medium text-[#2c2416] text-sm mb-0.5">Adresse</p>
                  <p className="text-[#8c7b6b] text-sm">Latrach, Hammamet, Tunisie</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-[#6b7c4e]/10 rounded-full flex items-center justify-center shrink-0">
                  <Phone size={18} className="text-[#6b7c4e]" />
                </div>
                <div>
                  <p className="font-medium text-[#2c2416] text-sm mb-0.5">Téléphone</p>
                  <a href="tel:+21600000000" className="text-[#8c7b6b] text-sm hover:text-[#c9935a] transition-colors">
                    +216 00 000 000
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-[#6b7c4e]/10 rounded-full flex items-center justify-center shrink-0">
                  <MessageCircle size={18} className="text-[#6b7c4e]" />
                </div>
                <div>
                  <p className="font-medium text-[#2c2416] text-sm mb-0.5">WhatsApp</p>
                  <a
                    href="https://wa.me/21600000000"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#8c7b6b] text-sm hover:text-[#c9935a] transition-colors"
                  >
                    Nous écrire sur WhatsApp
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-[#6b7c4e]/10 rounded-full flex items-center justify-center shrink-0">
                  <Mail size={18} className="text-[#6b7c4e]" />
                </div>
                <div>
                  <p className="font-medium text-[#2c2416] text-sm mb-0.5">Email</p>
                  <a href="mailto:contact@domainedesgrottes.tn" className="text-[#8c7b6b] text-sm hover:text-[#c9935a] transition-colors">
                    contact@domainedesgrottes.tn
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-[#6b7c4e]/10 rounded-full flex items-center justify-center shrink-0">
                  <Clock size={18} className="text-[#6b7c4e]" />
                </div>
                <div>
                  <p className="font-medium text-[#2c2416] text-sm mb-0.5">Réception</p>
                  <p className="text-[#8c7b6b] text-sm">Check-in : 15h — Check-out : 11h</p>
                </div>
              </div>
            </div>

            {/* Map placeholder */}
            <div className="mt-10 img-placeholder aspect-[16/9] rounded-sm flex items-center justify-center">
              <span className="text-sm opacity-40 italic">Carte Google Maps</span>
            </div>
          </div>

          {/* Formulaire */}
          <div>
            <h2 className="font-['Playfair_Display'] text-3xl mb-4">Envoyez-nous un message</h2>
            <div className="divider-left mb-8" />

            {sent ? (
              <div className="bg-[#6b7c4e]/10 border border-[#6b7c4e]/20 p-8 text-center">
                <p className="font-['Playfair_Display'] text-2xl text-[#6b7c4e] mb-2">Message envoyé !</p>
                <p className="text-[#8c7b6b] text-sm">Nous vous répondrons dans les plus brefs délais.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs text-[#8c7b6b] uppercase tracking-wide mb-2">Nom *</label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:border-[#6b7c4e] bg-white"
                      placeholder="Votre nom"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-[#8c7b6b] uppercase tracking-wide mb-2">Email *</label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:border-[#6b7c4e] bg-white"
                      placeholder="votre@email.com"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs text-[#8c7b6b] uppercase tracking-wide mb-2">Sujet</label>
                  <input
                    type="text"
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    className="w-full border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:border-[#6b7c4e] bg-white"
                    placeholder="Demande de renseignements, réservation…"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#8c7b6b] uppercase tracking-wide mb-2">Message *</label>
                  <textarea
                    required
                    rows={6}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:border-[#6b7c4e] bg-white resize-none"
                    placeholder="Votre message…"
                  />
                </div>
                <button type="submit" className="btn-primary w-full">
                  Envoyer le message
                </button>
                <p className="text-xs text-[#8c7b6b] text-center">
                  Votre client email s&apos;ouvrira pour envoyer le message.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
