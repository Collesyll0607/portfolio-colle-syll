import React, { useState } from 'react';
import { Award, ChevronDown, ChevronUp, GraduationCap, Languages, MapPin } from 'lucide-react';
import { ABOUT_DATA, PROFILE_DATA } from '../data/portfolioData';
import { SectionHeading } from '../components/SectionHeading';
import { RevealOnScroll } from '../components/RevealOnScroll';

export const AboutSection: React.FC = () => {
  const [showMore, setShowMore] = useState(false);

  return (
    <section
      id="a-propos"
      className="py-20 sm:py-28 bg-surface dark:bg-dark-surface border-b border-hairline dark:border-dark-border"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeading
          index="01"
          eyebrow={ABOUT_DATA.eyebrow}
          title={ABOUT_DATA.title}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Récit concis avec bouton "Lire la suite" */}
          <RevealOnScroll className="lg:col-span-7 space-y-5">
            <p className="text-base sm:text-[17px] text-ink-secondary dark:text-dark-secondary leading-[1.75]">
              {ABOUT_DATA.paragraphs[0]}
            </p>

            {showMore && (
              <div className="space-y-5">
                {ABOUT_DATA.paragraphs.slice(1).map((paragraph, idx) => (
                  <p
                    key={idx}
                    className="text-base sm:text-[17px] text-ink-secondary dark:text-dark-secondary leading-[1.75]"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            )}

            <button
              type="button"
              onClick={() => setShowMore((prev) => !prev)}
              aria-expanded={showMore}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest dark:text-emerald-400 hover:text-forest-secondary transition-colors"
            >
              <span>{showMore ? 'Réduire' : 'Lire la suite'}</span>
              {showMore ? (
                <ChevronUp className="w-4 h-4" />
              ) : (
                <ChevronDown className="w-4 h-4" />
              )}
            </button>
          </RevealOnScroll>

          {/* Fiche repère sobre */}
          <RevealOnScroll delayMs={100} className="lg:col-span-5">
            <div className="rounded-xl bg-canvas dark:bg-dark-canvas border border-hairline dark:border-dark-border p-6 sm:p-7 space-y-5">
              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3.5">
                  <GraduationCap className="w-5 h-5 text-forest dark:text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted dark:text-dark-muted">
                      Formation
                    </p>
                    <p className="font-semibold text-ink dark:text-dark-ink mt-0.5">
                      Licence 3 Ingénierie Informatique — UASZ
                    </p>
                    <p className="text-xs text-ink-secondary dark:text-dark-secondary mt-0.5">
                      2023 – 2026 · Résultats finaux &amp; diplôme à confirmer
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 pt-4 border-t border-hairline dark:border-dark-border">
                  <Award className="w-5 h-5 text-forest dark:text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted dark:text-dark-muted">
                      Certification
                    </p>
                    <p className="font-semibold text-ink dark:text-dark-ink mt-0.5">
                      Data Engineering — Programme FORCE-N
                    </p>
                    <p className="text-xs text-forest-secondary dark:text-emerald-400 font-medium mt-0.5">
                      Certificat obtenu (2026)
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 pt-4 border-t border-hairline dark:border-dark-border">
                  <MapPin className="w-5 h-5 text-forest dark:text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted dark:text-dark-muted">
                      Localisation
                    </p>
                    <p className="font-semibold text-ink dark:text-dark-ink mt-0.5">
                      {PROFILE_DATA.location}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 pt-4 border-t border-hairline dark:border-dark-border">
                  <Languages className="w-5 h-5 text-forest dark:text-emerald-400 shrink-0 mt-0.5" />
                  <div className="w-full">
                    <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted dark:text-dark-muted mb-2">
                      Langues
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {PROFILE_DATA.languages.map((lang) => (
                        <span
                          key={lang.name}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs bg-surface dark:bg-dark-surface border border-hairline dark:border-dark-border text-ink dark:text-dark-ink"
                        >
                          <span className="font-semibold">{lang.name}</span>
                          <span className="text-ink-muted dark:text-dark-muted">· {lang.level}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </RevealOnScroll>
        </div>

        {/* 4 axes d'intérêt affichés uniquement quand l'utilisateur clique sur "Lire la suite" */}
        {showMore && (
          <div className="mt-12 pt-10 border-t border-hairline dark:border-dark-border grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {ABOUT_DATA.focusAreas.map((area, idx) => (
              <div key={area.title} className="space-y-2">
                <span className="font-mono text-xs text-forest-secondary dark:text-emerald-400 font-semibold">
                  0{idx + 1}
                </span>
                <h3 className="font-display text-base font-bold text-ink dark:text-dark-ink">
                  {area.title}
                </h3>
                <p className="text-sm text-ink-secondary dark:text-dark-secondary leading-relaxed">
                  {area.description}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
