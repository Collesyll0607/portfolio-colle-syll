import React, { useState } from 'react';
import { ArrowUpRight, Github, Globe } from 'lucide-react';
import {
  FLAGSHIP_PROJECTS,
  PROFILE_DATA,
  ProjectCategory,
  SECONDARY_PROJECTS,
} from '../data/portfolioData';
import { SectionHeading } from '../components/SectionHeading';
import { ProjectCard } from '../components/ProjectCard';
import { RevealOnScroll } from '../components/RevealOnScroll';

export const ProjectsSection: React.FC = () => {
  const [filter, setFilter] = useState<ProjectCategory>('all');

  const visibleProjects =
    filter === 'all'
      ? FLAGSHIP_PROJECTS
      : FLAGSHIP_PROJECTS.filter((p) => p.category === filter);

  const dataIaCount = FLAGSHIP_PROJECTS.filter((p) => p.category === 'data-ia').length;
  const fullstackCount = FLAGSHIP_PROJECTS.filter((p) => p.category === 'fullstack').length;

  return (
    <section
      id="projets"
      className="py-20 sm:py-28 bg-surface dark:bg-dark-surface border-b border-hairline dark:border-dark-border"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="[&>div]:mb-0">
            <SectionHeading
              index="03"
              eyebrow="Projets sélectionnés"
              title="Études de cas : problèmes résolus, choix techniques et réalisations"
              subtitle="Chaque projet présenté ci-dessous a été conçu, développé et testé autour d’un cas d’usage concret, avec accès direct au code source et à sa démonstration."
            />
          </div>

          {/* Filtres sobres */}
          <div
            className="flex flex-wrap items-center gap-2 shrink-0"
            role="tablist"
            aria-label="Filtrer les projets"
          >
            {[
              { id: 'all' as ProjectCategory, label: `Tous (${FLAGSHIP_PROJECTS.length})` },
              { id: 'data-ia' as ProjectCategory, label: `Data & IA (${dataIaCount})` },
              { id: 'fullstack' as ProjectCategory, label: `Full-Stack (${fullstackCount})` },
            ].map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
                  className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors ${
                    active
                      ? 'bg-forest text-white'
                      : 'bg-canvas dark:bg-dark-canvas text-ink-secondary dark:text-dark-secondary border border-hairline dark:border-dark-border hover:border-forest/40'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 4 Projets phares en format étude de cas */}
        <div className="space-y-8">
          {visibleProjects.map((project, idx) => (
            <RevealOnScroll key={project.id} delayMs={Math.min(idx * 70, 210)}>
              <ProjectCard project={project} />
            </RevealOnScroll>
          ))}
        </div>

        {/* Autres réalisations complémentaires (conservation des projets fonctionnels existants) */}
        <RevealOnScroll delayMs={100}>
          <div className="mt-16 pt-14 border-t border-hairline dark:border-dark-border">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-forest-secondary dark:text-emerald-400 font-semibold">
                  Autres réalisations
                </p>
                <h3 className="mt-1 font-display text-xl sm:text-2xl font-bold text-ink dark:text-dark-ink">
                  Projets complémentaires en BI, Mobile et Architecture logicielle
                </h3>
              </div>

              <a
                href={PROFILE_DATA.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest dark:text-emerald-400 hover:underline shrink-0"
              >
                <Github className="w-4 h-4" />
                <span>Voir tous les dépôts GitHub</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {SECONDARY_PROJECTS.map((item) => (
                <article
                  key={item.id}
                  className="rounded-xl bg-canvas dark:bg-dark-canvas border border-hairline dark:border-dark-border p-5 sm:p-6 flex flex-col justify-between hover:border-forest/35 dark:hover:border-emerald-500/35 transition-colors"
                >
                  <div>
                    <span className="font-mono text-[11px] font-medium text-forest-secondary dark:text-emerald-400">
                      {item.category}
                    </span>
                    <h4 className="mt-1.5 font-display text-base font-bold text-ink dark:text-dark-ink leading-snug">
                      {item.title}
                    </h4>
                    <p className="mt-2.5 text-xs sm:text-sm text-ink-secondary dark:text-dark-secondary leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-hairline dark:border-dark-border space-y-3.5">
                    <div className="flex flex-wrap gap-1.5">
                      {item.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 rounded text-[11px] font-mono bg-surface dark:bg-dark-surface text-ink-secondary dark:text-dark-secondary border border-hairline dark:border-dark-border"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-4 text-xs font-semibold">
                      {item.liveUrl && (
                        <a
                          href={item.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-forest dark:text-emerald-400 hover:underline"
                        >
                          <Globe className="w-3.5 h-3.5" />
                          <span>Démo</span>
                        </a>
                      )}
                      <a
                        href={item.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-ink-secondary dark:text-dark-secondary hover:text-ink dark:hover:text-dark-ink hover:underline"
                      >
                        <Github className="w-3.5 h-3.5" />
                        <span>GitHub</span>
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
};
