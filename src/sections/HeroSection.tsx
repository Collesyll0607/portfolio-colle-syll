import React from 'react';
import { ArrowRight, Download } from 'lucide-react';
import { PROFILE_DATA } from '../data/portfolioData';

const HERO_STACK_STRIP = [
  'PYTHON',
  'APACHE KAFKA',
  'SNOWFLAKE',
  'REACT',
  'TYPESCRIPT',
  'SPRING BOOT',
  'SCIKIT-LEARN',
];

export const HeroSection: React.FC = () => {
  return (
    <section
      id="accueil"
      className="relative min-h-screen flex flex-col justify-between pt-32 pb-12 sm:pt-40 sm:pb-16 bg-hero-emerald text-white overflow-hidden"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8 w-full flex-1 flex flex-col items-center justify-center text-center">
        {/* Pilule de statut centrée (Style Référence 1) */}
        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/[0.04] border border-white/12 text-xs sm:text-[13px] font-mono text-white/75 mb-8">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>{PROFILE_DATA.fullNameUpper} · Ingénierie Informatique Junior</span>
        </div>

        {/* Typographie monumentale mêlant Sans-Serif géométrique et Serif italique émeraude */}
        <h1 className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-[78px] font-extrabold tracking-tight leading-[1.04] text-[#ECEFE9]">
          Je conçois des{' '}
          <span className="font-serif italic font-normal text-emerald-400 tracking-normal">
            solutions
          </span>
          <br />
          data &amp; numériques
        </h1>

        {/* Signature code-pill centrée (Style Référence 1) */}
        <div className="mt-7 inline-flex flex-wrap items-center justify-center gap-x-1.5 px-5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 font-mono text-xs sm:text-sm text-white/70">
          <span className="text-emerald-400">const</span>
          <span className="text-white/95 font-medium">colleSyll</span>
          <span className="text-white/40">=</span>
          <span className="text-white/40">{'{'}</span>
          <span className="text-white/55">role:</span>
          <span className="text-white">&quot;Data &amp; IA&quot;</span>
          <span className="text-white/40">,</span>
          <span className="text-white/55">certif:</span>
          <span className="text-white">&quot;FORCE-N&quot;</span>
          <span className="text-white/40">,</span>
          <span className="text-white/55">stack:</span>
          <span className="text-white">&quot;Full-Stack&quot;</span>
          <span className="text-white/40">{'}'}</span>
        </div>

        {/* Courte présentation centrée */}
        <p className="mt-7 text-base sm:text-lg text-white/70 leading-relaxed max-w-2xl">
          {PROFILE_DATA.heroHeadline} Formée en Ingénierie Informatique à l&apos;UASZ et certifiée
          Data Engineering (FORCE-N).
        </p>

        {/* Boutons pilules (Style Référence 1) + accès discret au CV */}
        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#projets"
            className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full text-sm sm:text-base font-bold bg-[#18B87A] text-[#061810] hover:bg-[#1FD08B] transition-all duration-200 hover:-translate-y-0.5"
          >
            <span>Découvrir mes projets</span>
            <ArrowRight className="w-4 h-4" />
          </a>

          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-sm sm:text-base font-semibold bg-white/[0.03] text-white border border-white/15 hover:border-white/35 hover:bg-white/[0.07] transition-all duration-200 hover:-translate-y-0.5"
          >
            <span>Me contacter</span>
          </a>
        </div>

        <div className="mt-5">
          <a
            href={PROFILE_DATA.cvUrl}
            download={PROFILE_DATA.cvFileName}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-mono text-white/50 hover:text-emerald-400 transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Télécharger mon CV (PDF)</span>
          </a>
        </div>
      </div>

      {/* Bandeau minimaliste des technologies en bas du Hero (Style Référence 1) */}
      <div className="max-w-5xl mx-auto px-5 sm:px-8 w-full pt-12">
        <div className="flex flex-wrap items-center justify-center gap-x-8 sm:gap-x-11 gap-y-3 font-mono text-[11px] sm:text-xs tracking-[0.22em] text-white/35">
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
