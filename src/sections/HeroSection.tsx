import React from 'react';
import { ArrowRight, Download, Mail, MapPin } from 'lucide-react';
import { HERO_HIGHLIGHTS, PROFILE_DATA } from '../data/portfolioData';

export const HeroSection: React.FC = () => {
  return (
    <section
      id="accueil"
      className="relative pt-32 pb-20 sm:pt-40 sm:pb-28 bg-architectural-grid border-b border-hairline dark:border-dark-border"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-4xl">
          {/* Identité & positionnement immédiat */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mb-6">
            <span className="font-mono text-xs sm:text-sm font-semibold tracking-[0.18em] text-forest dark:text-emerald-400">
              {PROFILE_DATA.fullNameUpper}
            </span>
            <span className="hidden sm:inline-block w-1 h-1 rounded-full bg-forest/35 dark:bg-emerald-400/40" aria-hidden="true" />
            <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-ink-secondary dark:text-dark-secondary">
              <MapPin className="w-3.5 h-3.5 text-forest-secondary dark:text-emerald-400" />
              {PROFILE_DATA.location}
            </span>
          </div>

          <p className="text-sm sm:text-base font-semibold text-forest-secondary dark:text-emerald-400 tracking-tight mb-4">
            {PROFILE_DATA.positioning}
          </p>

          {/* Accroche principale sobre et forte */}
          <h1 className="font-display text-3xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight text-ink dark:text-dark-ink leading-[1.12]">
            {PROFILE_DATA.heroHeadline}
          </h1>

          {/* Présentation courte et précise */}
          <p className="mt-6 text-base sm:text-lg text-ink-secondary dark:text-dark-secondary leading-relaxed max-w-2xl">
            {PROFILE_DATA.heroSummary}
          </p>

          {/* Actions principales + accès discret au CV */}
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#projets"
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-lg text-sm sm:text-base font-semibold bg-forest text-white hover:bg-forest-secondary transition-colors shadow-subtle"
            >
              <span>Découvrir mes projets</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg text-sm sm:text-base font-semibold bg-surface dark:bg-dark-surface text-ink dark:text-dark-ink border border-hairline dark:border-dark-border hover:border-forest/40 dark:hover:border-emerald-500/40 transition-colors"
            >
              <Mail className="w-4 h-4 text-forest-secondary dark:text-emerald-400" />
              <span>Me contacter</span>
            </a>

            <a
              href={PROFILE_DATA.cvUrl}
              download={PROFILE_DATA.cvFileName}
              className="inline-flex items-center gap-2 px-3 py-2 text-sm font-medium text-ink-secondary dark:text-dark-secondary hover:text-forest dark:hover:text-emerald-400 transition-colors underline underline-offset-4 decoration-hairline hover:decoration-forest"
            >
              <Download className="w-4 h-4" />
              <span>Télécharger mon CV (PDF)</span>
            </a>
          </div>
        </div>

        {/* Repères factuels en bas du Hero */}
        <div className="mt-16 sm:mt-20 pt-8 border-t border-hairline dark:border-dark-border grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
          {HERO_HIGHLIGHTS.map((item) => (
            <div key={item.label} className="space-y-1">
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-ink-muted dark:text-dark-muted">
                {item.label}
              </p>
              <p className="font-display text-base font-bold text-ink dark:text-dark-ink">
                {item.value}
              </p>
              <p className="text-sm text-ink-secondary dark:text-dark-secondary">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
