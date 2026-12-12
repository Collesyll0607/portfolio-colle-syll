import React from 'react';
import { ArrowRight, Download } from 'lucide-react';
import { PROFILE_DATA } from '../data/portfolioData';

const HERO_STACK_STRIP = [
  'PYTHON',
  'KAFKA',
  'SNOWFLAKE',
  'REACT',
  'SPRING BOOT',
  'SCIKIT-LEARN',
];

export const HeroSection: React.FC = () => {
  return (
    <section
      id="accueil"
      className="relative min-h-[92vh] sm:min-h-screen flex flex-col justify-between pt-28 pb-20 sm:pt-36 sm:pb-16 bg-hero-emerald text-white overflow-hidden"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8 w-full flex-1 flex flex-col items-center justify-center text-center">
        {/* Pilule de statut compacte — tient sur une seule ligne même sur mobile */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/12 text-[11px] sm:text-xs font-mono text-white/75 mb-7 whitespace-nowrap">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
          <span>Disponible · Data, IA &amp; Développement</span>
        </div>

        {/* Titre monumental équilibré sur 2 lignes propres sur mobile ET desktop */}
        <h1 className="font-display text-[38px] sm:text-6xl md:text-7xl lg:text-[78px] font-extrabold tracking-tight leading-[1.06] text-[#ECEFE9]">
          Transformer la{' '}
          <span className="font-serif italic font-normal text-emerald-400 tracking-normal">
            data
          </span>
          <br />
          en solutions utiles
        </h1>

        {/* Pilule de code compacte — une seule ligne nette sur mobile et desktop */}
        <div className="mt-6 max-w-full overflow-x-auto">
          <div className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/[0.04] border border-white/10 font-mono text-[11px] sm:text-sm text-white/70 whitespace-nowrap">
            <span className="text-emerald-400">const</span>
            <span className="text-white/95 font-medium">profile</span>
            <span className="text-white/40">=</span>
            <span className="text-white/40">{'{'}</span>
            <span className="text-white/55">focus:</span>
            <span className="text-white">&quot;Data &amp; IA&quot;,</span>
            <span className="text-white/55">dev:</span>
            <span className="text-white">&quot;Full-Stack&quot;</span>
            <span className="text-white/40">{'}'}</span>
          </div>
        </div>

        {/* Présentation courte et percutante (sans répétition du titre) */}
        <p className="mt-6 text-sm sm:text-lg text-white/70 leading-relaxed max-w-xl">
          <strong className="text-white/95 font-semibold">Collé Syll</strong> — Ingénierie
          Informatique (UASZ) &amp; certifiée Data Engineering (FORCE-N).
        </p>

        {/* Boutons pilules + accès discret au CV */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
          <a
            href="#projets"
            className="inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full text-sm sm:text-base font-bold bg-[#18B87A] text-[#061810] hover:bg-[#1FD08B] transition-all duration-200 hover:-translate-y-0.5"
          >
            <span>Découvrir mes projets</span>
            <ArrowRight className="w-4 h-4" />
          </a>

          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full text-sm sm:text-base font-semibold bg-white/[0.03] text-white border border-white/15 hover:border-white/35 hover:bg-white/[0.07] transition-all duration-200 hover:-translate-y-0.5"
          >
            <span>Me contacter</span>
          </a>
        </div>

        <div className="mt-5">
          <a
            href={PROFILE_DATA.cvUrl}
            download={PROFILE_DATA.cvFileName}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-mono text-white/55 hover:text-emerald-400 transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Télécharger mon CV (PDF)</span>
          </a>
        </div>
      </div>

      {/* Bandeau technologique minimaliste en bas du Hero */}
      <div className="max-w-5xl mx-auto px-5 sm:px-8 w-full pt-10">
        <div className="flex flex-wrap items-center justify-center gap-x-6 sm:gap-x-10 gap-y-2.5 font-mono text-[10px] sm:text-xs tracking-[0.2em] text-white/35">
          {HERO_STACK_STRIP.map((item) => (
            <span key={item} className="hover:text-white/70 transition-colors">
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};
