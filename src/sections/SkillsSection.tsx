import React, { useState } from 'react';
import { SKILL_GROUPS } from '../data/portfolioData';
import { TechLogo } from '../components/TechLogo';
import { RevealOnScroll } from '../components/RevealOnScroll';

export const SkillsSection: React.FC = () => {
  const [activeGroupId, setActiveGroupId] = useState<string>('developpement');

  const selectedGroups =
    activeGroupId === 'all'
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((group) => group.id === activeGroupId);

  return (
    <section
      id="competences"
      className="py-20 sm:py-28 bg-dot-grid border-b border-hairline dark:border-dark-border"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        {/* Titre centré minimaliste avec trait vert (Style Référence 2) */}
        <div className="text-center mb-10">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-forest-secondary dark:text-emerald-400 font-semibold mb-2">
            Stack &amp; Environnement Technique
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-ink dark:text-dark-ink">
            Compétences
          </h2>
          <div className="w-12 h-1 bg-forest-bright rounded-full mx-auto mt-3.5" aria-hidden="true" />
          <p className="mt-4 text-sm sm:text-base text-ink-secondary dark:text-dark-secondary max-w-xl mx-auto">
            Technologies et notions organisées par domaine, présentées avec transparence selon mon
            contexte réel de pratique — sans barres de progression artificielles.
          </p>
        </div>

        {/* Sélecteur de catégories épuré */}
        <div
          className="flex flex-wrap items-center justify-center gap-2 mb-12"
          role="tablist"
          aria-label="Catégories de compétences"
        >
          {SKILL_GROUPS.map((group) => {
            const isActive = activeGroupId === group.id;
            return (
              <button
                key={group.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveGroupId(group.id)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                  isActive
                    ? 'bg-forest text-white shadow-sm'
                    : 'bg-surface dark:bg-dark-surface text-ink-secondary dark:text-dark-secondary border border-hairline dark:border-dark-border hover:border-forest/40 hover:text-ink dark:hover:text-dark-ink'
                }`}
              >
                {group.title}
              </button>
            );
          })}

          <button
            type="button"
            role="tab"
            aria-selected={activeGroupId === 'all'}
            onClick={() => setActiveGroupId('all')}
            className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all ${
              activeGroupId === 'all'
                ? 'bg-forest text-white shadow-sm'
                : 'bg-surface dark:bg-dark-surface text-ink-secondary dark:text-dark-secondary border border-hairline dark:border-dark-border hover:border-forest/40 hover:text-ink dark:hover:text-dark-ink'
            }`}
          >
            Tout afficher
          </button>
        </div>

        {/* Grille de cartes carrées blanches flottantes avec logos officiels (Style Référence 2) */}
        <div className="space-y-12">
          {selectedGroups.map((group) => (
            <RevealOnScroll key={group.id}>
              <div className="space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 px-1">
                  <h3 className="font-display text-base sm:text-lg font-bold text-ink dark:text-dark-ink">
                    {group.title}
                  </h3>
                  <span className="text-xs font-mono text-forest-secondary dark:text-emerald-400">
                    {group.practiceNote}
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                  {group.items.map((tech) => (
                    <div
                      key={tech}
                      className="group rounded-2xl bg-surface dark:bg-dark-surface border border-hairline/90 dark:border-dark-border p-5 min-h-[124px] flex flex-col items-center justify-center gap-3.5 text-center shadow-skill hover:shadow-skill-hover hover:-translate-y-1 hover:border-forest/30 dark:hover:border-emerald-500/35 transition-all duration-200"
                    >
                      <TechLogo name={tech} />
                      <span className="text-xs sm:text-[13px] font-semibold text-ink dark:text-dark-ink leading-tight">
                        {tech}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
};
