import React, { useState } from 'react';
import {
  Check,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Github,
  Globe,
  ShieldCheck,
} from 'lucide-react';
import { FlagshipProject } from '../data/portfolioData';
import { ProjectVisual } from '../assets/ProjectSchematics';

interface ProjectCardProps {
  project: FlagshipProject;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <article className="group rounded-2xl bg-surface dark:bg-dark-surface border border-hairline dark:border-dark-border shadow-card hover:shadow-card-hover hover:border-forest/30 dark:hover:border-emerald-500/35 transition-all duration-300 overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Colonne Gauche : Visuel d'architecture & méta-informations (5 cols) */}
        <div className="lg:col-span-5 bg-canvas/70 dark:bg-dark-canvas/70 p-6 sm:p-7 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-hairline dark:border-dark-border">
          <div>
            {/* Index & Catégorie */}
            <div className="flex items-center justify-between gap-2 mb-4">
              <span className="font-mono text-xs font-semibold text-forest dark:text-emerald-400">
                PROJET {project.index}
              </span>
              <span className="px-2.5 py-1 rounded-md text-[11px] font-mono font-medium bg-surface dark:bg-dark-surface text-ink-secondary dark:text-dark-secondary border border-hairline dark:border-dark-border">
                {project.categoryLabel}
              </span>
            </div>

            {/* Schéma d'architecture dédié */}
            <div className="rounded-xl overflow-hidden border border-hairline dark:border-dark-border bg-canvas transition-transform duration-500 ease-out group-hover:scale-[1.01]">
              <ProjectVisual type={project.visualType} />
            </div>

            <p className="mt-3.5 font-mono text-xs font-medium text-forest-secondary dark:text-emerald-400">
              {project.keyFact}
            </p>
          </div>

          {/* Stack technique + Actions réelles */}
          <div className="mt-6 pt-5 border-t border-hairline dark:border-dark-border space-y-5">
            <div className="flex flex-wrap gap-1.5">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded-md text-xs font-mono font-medium bg-surface dark:bg-dark-surface text-ink dark:text-dark-ink border border-hairline dark:border-dark-border"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold bg-forest text-white hover:bg-forest-secondary transition-colors"
                >
                  <Globe className="w-4 h-4" />
                  <span>Voir la démonstration</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-80" />
                </a>
              )}

              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold bg-surface dark:bg-dark-surface text-ink dark:text-dark-ink border border-hairline dark:border-dark-border hover:border-forest/40 dark:hover:border-emerald-500/40 transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>Code source</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-60" />
              </a>
            </div>
          </div>
        </div>

        {/* Colonne Droite : Étude de cas structurée (7 cols) */}
        <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
          <div className="space-y-5">
            <div>
              <p className="text-xs sm:text-sm font-medium text-forest-secondary dark:text-emerald-400">
                {project.subtitle}
              </p>
              <h3 className="mt-1 font-display text-xl sm:text-2xl font-extrabold text-ink dark:text-dark-ink leading-snug">
                {project.title}
              </h3>
              <p className="mt-3 text-sm sm:text-[15px] text-ink-secondary dark:text-dark-secondary leading-relaxed">
                {project.shortDescription}
              </p>
            </div>

            {/* Problème & Solution */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-canvas dark:bg-dark-canvas border border-hairline dark:border-dark-border">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-muted dark:text-dark-muted mb-1.5">
                  Problème adressé
                </p>
                <p className="text-xs sm:text-sm text-ink-secondary dark:text-dark-secondary leading-relaxed">
                  {project.problem}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-canvas dark:bg-dark-canvas border border-hairline dark:border-dark-border">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-forest-secondary dark:text-emerald-400 mb-1.5">
                  Solution développée
                </p>
                <p className="text-xs sm:text-sm text-ink-secondary dark:text-dark-secondary leading-relaxed">
                  {project.solution}
                </p>
              </div>
            </div>

            {/* Contribution personnelle */}
            <div className="p-4 rounded-xl bg-forest-muted/70 dark:bg-dark-canvas border border-forest/15 dark:border-dark-border">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-forest dark:text-emerald-400 mb-1">
                Ma contribution
              </p>
              <p className="text-xs sm:text-sm text-ink dark:text-dark-ink leading-relaxed">
                {project.contribution}
              </p>
            </div>

            {/* Note éthique si applicable (MamaCare IA) */}
            {project.ethicalNote && (
              <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-canvas dark:bg-dark-canvas border border-hairline dark:border-dark-border text-xs text-ink-secondary dark:text-dark-secondary">
                <ShieldCheck className="w-4 h-4 text-forest-secondary dark:text-emerald-400 shrink-0 mt-0.5" />
                <p className="leading-relaxed">{project.ethicalNote}</p>
              </div>
            )}
          </div>

          {/* Fonctionnalités clés (dépliable pour garder une lecture aérée) */}
          <div className="mt-6 pt-5 border-t border-hairline dark:border-dark-border">
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              aria-expanded={expanded}
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-forest dark:text-emerald-400 hover:text-forest-secondary transition-colors"
            >
              <span>
                {expanded
                  ? 'Masquer les fonctionnalités principales'
                  : `Voir les ${project.features.length} fonctionnalités principales`}
              </span>
              {expanded ? (
                <ChevronUp className="w-4 h-4" />
              ) : (
                <ChevronDown className="w-4 h-4" />
              )}
            </button>

            {expanded && (
              <ul className="mt-4 space-y-2.5">
                {project.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-ink-secondary dark:text-dark-secondary leading-relaxed"
                  >
                    <Check className="w-4 h-4 text-forest-secondary dark:text-emerald-400 shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </article>
  );
};
