import React, { useState } from 'react';
import { ExternalLink, Github, Layers } from 'lucide-react';
import { PROFILE_DATA, PROJECTS_DATA, ProjectDomain } from '../data/portfolioData';
import { SectionHeading } from '../components/SectionHeading';
import { ProjectCard } from '../components/ProjectCard';
import { RevealOnScroll } from '../components/RevealOnScroll';

type FilterType = 'all' | ProjectDomain;

export const ProjectsSection: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<FilterType>('all');

  const filteredProjects =
    activeFilter === 'all'
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((project) => project.domain === activeFilter);

  const dataAiCount = PROJECTS_DATA.filter((p) => p.domain === 'data-ai').length;
  const webCount = PROJECTS_DATA.filter((p) => p.domain === 'web-software').length;
  const deployedCount = PROJECTS_DATA.filter((p) => Boolean(p.liveUrl)).length;

  return (
    <section
      id="projets"
      className="py-20 sm:py-28 bg-brand-white dark:bg-brand-darkSurface border-y border-brand-primary/10 dark:border-brand-darkBorder"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl [&>div]:mb-0">
            <SectionHeading
              badge="Réalisations Techniques"
              title="Projets en Data Engineering, Machine Learning et Génie Logiciel"
              subtitle={`Ensemble des ${PROJECTS_DATA.length} projets finalisés et fonctionnels — dont ${deployedCount} accessibles directement en ligne — répondant à des problématiques concrètes de données, d’IA et d’architecture applicative.`}
            />
          </div>

          {/* Filtres par pôle */}
          <div
            className="flex flex-wrap items-center gap-2 shrink-0"
            role="tablist"
            aria-label="Filtrer les projets par domaine"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeFilter === 'all'}
              onClick={() => setActiveFilter('all')}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                activeFilter === 'all'
                  ? 'bg-brand-primary text-brand-cream shadow-sm dark:bg-brand-orange dark:text-brand-charcoal'
                  : 'bg-brand-cream dark:bg-brand-darkBg text-brand-charcoal/80 dark:text-brand-cream/80 border border-brand-primary/15 dark:border-brand-darkBorder hover:border-brand-secondary'
              }`}
            >
              Tous ({PROJECTS_DATA.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeFilter === 'data-ai'}
              onClick={() => setActiveFilter('data-ai')}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                activeFilter === 'data-ai'
                  ? 'bg-brand-primary text-brand-cream shadow-sm dark:bg-brand-orange dark:text-brand-charcoal'
                  : 'bg-brand-cream dark:bg-brand-darkBg text-brand-charcoal/80 dark:text-brand-cream/80 border border-brand-primary/15 dark:border-brand-darkBorder hover:border-brand-secondary'
              }`}
            >
              Data &amp; IA ({dataAiCount})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeFilter === 'web-software'}
              onClick={() => setActiveFilter('web-software')}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                activeFilter === 'web-software'
                  ? 'bg-brand-primary text-brand-cream shadow-sm dark:bg-brand-orange dark:text-brand-charcoal'
                  : 'bg-brand-cream dark:bg-brand-darkBg text-brand-charcoal/80 dark:text-brand-cream/80 border border-brand-primary/15 dark:border-brand-darkBorder hover:border-brand-secondary'
              }`}
            >
              Web, Mobile &amp; Architecture ({webCount})
            </button>
          </div>
        </div>

        {/* Grille des cartes de projets */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredProjects.map((project, index) => (
            <RevealOnScroll
              key={project.id}
              delayMs={Math.min(index * 70, 280)}
              className={activeFilter === 'all' && index === 0 ? 'lg:col-span-2 flex' : 'flex'}
            >
              <ProjectCard
                project={project}
                featured={activeFilter === 'all' && index === 0}
              />
            </RevealOnScroll>
          ))}
        </div>

        {/* Bandeau d'accès au profil GitHub global */}
        <RevealOnScroll delayMs={100}>
          <div className="mt-14 p-6 sm:p-9 rounded-2xl bg-brand-primary text-brand-cream flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-elevated border border-brand-secondary/40">
            <div className="space-y-2">
              <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-brand-orange font-bold">
                <Layers className="w-3.5 h-3.5" />
                <span>Code Source &amp; Architecture Documentée</span>
              </p>
              <h3 className="text-lg sm:text-2xl font-extrabold tracking-tight">
                Explorez l’ensemble de mes dépôts sur GitHub
              </h3>
              <p className="text-xs sm:text-sm text-brand-cream/80 max-w-xl leading-relaxed">
                Tous mes projets présentés sont fonctionnels, versionnés et documentés avec leurs
                architectures, jeux de données et instructions d’exécution sur mon profil GitHub.
              </p>
            </div>

            <a
              href={PROFILE_DATA.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl text-sm font-bold bg-brand-orange text-brand-charcoal hover:bg-brand-orange/90 transition-all shrink-0 shadow-sm hover:-translate-y-0.5"
            >
              <Github className="w-4 h-4" />
              <span>Voir mon GitHub ({PROFILE_DATA.contact.githubHandle})</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
};
