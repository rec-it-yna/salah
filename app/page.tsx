import Link from "next/link";
import { suites } from "@/data/suites";
import SuiteCard from "@/components/SuiteCard";
import { Mountain, Bike, Bird, Flower2, Sunset, Waves } from "lucide-react";

export default function HomePage() {
  return (
    <>
      {/* ── HERO ── */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="img-placeholder absolute inset-0" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#2c2416]/60 via-[#2c2416]/40 to-[#2c2416]/70" />
        <div className="relative z-10 text-center text-white px-6 max-w-4xl mx-auto">
          <p className="text-[#c9935a] text-xs tracking-[0.35em] uppercase mb-6 font-light">
            Maison d&apos;hôtes troglodyte — Latrach, Tunisie
          </p>
          <h1 className="font-['Playfair_Display'] text-5xl md:text-7xl font-light leading-tight mb-6">
            Dormir au cœur des grottes,<br />
            <em>vivre la nature autrement</em>
          </h1>
          <div className="divider" />
          <p className="text-white/80 text-lg md:text-xl font-light max-w-2xl mx-auto mb-10 leading-relaxed">
            Au cœur d&apos;une oliveraie de 5 hectares, le Domaine des Grottes vous invite à vivre
            une expérience rare, entre nature, silence et authenticité.
          </p>
          <Link href="/reservation" className="btn-primary">
            Réserver votre séjour
          </Link>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/50">
          <span className="text-xs tracking-widest uppercase">Découvrir</span>
          <div className="w-px h-10 bg-white/30" />
        </div>
      </section>

      {/* ── INTRO DOMAINE ── */}
      <section className="py-24 bg-[#faf7f2]">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-[#c9935a] text-xs tracking-[0.25em] uppercase mb-4">Le Domaine</p>
            <h2 className="section-title mb-4">Un lieu unique<br />entre pierre et nature</h2>
            <div className="divider-left" />
            <p className="text-[#8c7b6b] leading-relaxed mb-4">
              Le Domaine des Grottes est un lieu d&apos;exception, creusé dans la roche et entouré d&apos;une
              oliveraie de 5 hectares. Pensé dans le respect de son environnement, il allie authenticité
              et confort pour offrir une expérience immersive et apaisante.
            </p>
            <p className="text-[#8c7b6b] leading-relaxed mb-8">
              À proximité, un lac naturel abrite une biodiversité remarquable, entre fleurs sauvages
              et oiseaux migrateurs. Ce cadre unique fait du Domaine un véritable refuge pour
              les amoureux de nature.
            </p>
            <Link href="/domaine" className="btn-outline">
              Découvrir le domaine
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="img-placeholder aspect-[3/4] rounded-sm" />
            <div className="img-placeholder aspect-[3/4] rounded-sm mt-8" />
          </div>
        </div>
      </section>

      {/* ── CHIFFRES ── */}
      <section className="bg-[#6b7c4e] py-16">
        <div className="max-w-4xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
          {[
            ["5", "Hectares d'oliveraie"],
            ["6", "Suites troglodytes"],
            ["1", "Piscine naturelle"],
            ["∞", "Moments uniques"],
          ].map(([num, label]) => (
            <div key={label}>
              <p className="font-['Playfair_Display'] text-5xl font-light mb-2">{num}</p>
              <p className="text-white/70 text-sm tracking-wide">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── SUITES ── */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <p className="text-[#c9935a] text-xs tracking-[0.25em] uppercase mb-4">Hébergement</p>
            <h2 className="section-title">6 suites troglodytes,<br />entre charme et confort</h2>
            <div className="divider" />
            <p className="text-[#8c7b6b] max-w-xl mx-auto">
              Chaque suite a été conçue pour préserver l&apos;âme du lieu tout en offrant
              le confort essentiel à un séjour moderne.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {suites.map((suite) => (
              <SuiteCard key={suite.id} suite={suite} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Link href="/suites" className="btn-outline">
              Voir toutes les suites
            </Link>
          </div>
        </div>
      </section>

      {/* ── EXPÉRIENCES ── */}
      <section className="py-24 bg-[#f5efe6]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <p className="text-[#c9935a] text-xs tracking-[0.25em] uppercase mb-4">Activités</p>
            <h2 className="section-title">Vivre plus qu&apos;un séjour</h2>
            <div className="divider" />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {[
              { icon: Mountain, label: "Randonnées", desc: "Autour des grottes" },
              { icon: Bike, label: "VTT", desc: "Explorer les environs" },
              { icon: Bird, label: "Ornithologie", desc: "Oiseaux migrateurs" },
              { icon: Flower2, label: "Flore locale", desc: "Découverte botanique" },
              { icon: Sunset, label: "Couchers de soleil", desc: "Face aux paysages" },
              { icon: Waves, label: "Piscine", desc: "Détente & contemplation" },
            ].map(({ icon: Icon, label, desc }) => (
              <div key={label} className="text-center bg-white p-6 shadow-sm">
                <div className="w-12 h-12 bg-[#f5efe6] rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon size={22} className="text-[#6b7c4e]" />
                </div>
                <h4 className="font-['Playfair_Display'] text-base mb-1">{label}</h4>
                <p className="text-xs text-[#8c7b6b]">{desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link href="/experiences" className="btn-outline">
              Toutes les expériences
            </Link>
          </div>
        </div>
      </section>

      {/* ── PISCINE ── */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <div className="img-placeholder aspect-[4/3] rounded-sm" />
          <div>
            <p className="text-[#c9935a] text-xs tracking-[0.25em] uppercase mb-4">Bien-être</p>
            <h2 className="section-title mb-4">Un luxe simple au<br />cœur de la nature</h2>
            <div className="divider-left" />
            <p className="text-[#8c7b6b] leading-relaxed mb-8">
              La piscine du Domaine, ouverte sur le paysage naturel, est une invitation à la détente
              et à la contemplation. Entourée d&apos;oliviers et de silence, elle offre un moment
              privilégié pour se ressourcer.
            </p>
            <Link href="/bien-etre" className="btn-outline">
              En savoir plus
            </Link>
          </div>
        </div>
      </section>

      {/* ── RESTAURATION ── */}
      <section className="py-24 bg-[#2c2416] text-white">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-[#c9935a] text-xs tracking-[0.25em] uppercase mb-4">Table</p>
            <h2 className="font-['Playfair_Display'] text-4xl font-light mb-4">
              Saveurs locales<br />et convivialité
            </h2>
            <div className="divider-left" />
            <p className="text-white/70 leading-relaxed mb-4">
              Chaque matin, profitez d&apos;un petit-déjeuner complet, préparé avec soin.
            </p>
            <p className="text-white/70 leading-relaxed mb-8">
              Sur demande, nous organisons des dîners mettant à l&apos;honneur les produits locaux
              et la cuisine traditionnelle tunisienne.
            </p>
            <Link href="/restauration" className="btn-primary">
              Découvrir la table
            </Link>
          </div>
          <div className="img-placeholder aspect-[4/3] rounded-sm" />
        </div>
      </section>

      {/* ── CTA FINAL ── */}
      <section className="relative py-32 text-center overflow-hidden">
        <div className="img-placeholder absolute inset-0" />
        <div className="absolute inset-0 bg-[#2c2416]/75" />
        <div className="relative z-10 text-white max-w-2xl mx-auto px-6">
          <h2 className="font-['Playfair_Display'] text-4xl md:text-5xl font-light mb-4">
            Prêt pour une expérience<br /><em>hors du temps ?</em>
          </h2>
          <div className="divider" />
          <p className="text-white/75 mb-10">
            Réservez directement pour bénéficier des meilleurs tarifs.
          </p>
          <Link href="/reservation" className="btn-primary">
            Réserver votre séjour
          </Link>
        </div>
      </section>
    </>
  );
}
