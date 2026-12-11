import React, { useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  ExternalLink,
  Github,
  Globe,
  Sparkles,
} from 'lucide-react';
import { PROFILE_DATA, ProjectItem } from '../data/portfolioData';
import { ProjectSchematic } from '../assets/ProjectSchematics';

interface ProjectCardProps {
  project: ProjectItem;
  featured?: boolean;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, featured = false }) => {
  const [showDetails, setShowDetails] = useState(featured);
  const hasGithubLink = Boolean(project.githubUrl && project.githubUrl.trim().length > 0);
  const hasLiveLink = Boolean(project.liveUrl && project.liveUrl.trim().length > 0);

  return (
    <article
      className={`group relative w-full flex flex-col rounded-2xl border transition-all duration-300 overflow-hidden bg-brand-white dark:bg-brand-darkSurface ${
        featured
          ? 'border-brand-primary/20 dark:border-brand-secondary/50 shadow-elevated'
          : 'border-brand-primary/12 dark:border-brand-darkBorder shadow-soft hover:shadow-elevated hover:-translate-y-1 hover:border-brand-secondary/40'
      }`}
    >
      {/* En-tête visuel : Schéma d'architecture sur-mesure */}
      <div className="relative bg-brand-primary dark:bg-brand-darkBg px-5 pt-4 pb-3 border-b border-brand-secondary/30 overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold bg-brand-secondary/70 text-brand-cream border border-brand-cream/15">
              {project.domainLabel}
            </span>
            {hasLiveLink ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-400/40 hover:bg-emerald-500/30 transition-colors"
                title="Ouvrir l'application déployée en ligne"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>Déployé en ligne</span>
                <ExternalLink className="w-2.5 h-2.5" />
              </a>
            ) : (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold bg-brand-cream/10 text-brand-cream/90 border border-brand-cream/20">
                <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                <span>Projet finalisé</span>
              </span>
            )}
          </div>
          {project.keyMetric && (
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold bg-brand-orange text-brand-charcoal shadow-sm">
              <Sparkles className="w-3 h-3" />
              {project.keyMetric}
            </span>
          )}
        </div>

        <div className="transition-transform duration-500 ease-out group-hover:scale-[1.02]">
          <ProjectSchematic type={project.architectureType} />
        </div>
      </div>

      {/* Corps de la carte */}
      <div className="flex-1 flex flex-col p-6 sm:p-7">
        <div className="mb-2.5">
          <span className="font-mono text-xs font-semibold text-brand-secondary dark:text-emerald-400 tracking-tight">
            {project.shortTag}
          </span>
          <h3 className="mt-1 text-xl font-extrabold text-brand-charcoal dark:text-brand-cream group-hover:text-brand-primary dark:group-hover:text-emerald-300 transition-colors leading-snug">
            {hasLiveLink ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline decoration-brand-orange/60 underline-offset-4"
              >
                {project.title}
              </a>
            ) : (
              project.title
            )}
          </h3>
        </div>

        <p className="text-sm sm:text-[15px] text-brand-charcoal/80 dark:text-brand-cream/80 leading-relaxed">
          {project.description}
        </p>

        {/* Bouton pour afficher/masquer les points techniques clés */}
        <div className="mt-4">
          <button
            type="button"
            onClick={() => setShowDetails((prev) => !prev)}
            aria-expanded={showDetails}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-primary dark:text-emerald-400 hover:text-brand-secondary transition-colors"
          >
            <span>
              {showDetails
                ? 'Masquer les détails techniques'
                : 'Voir l’architecture & les réalisations clés'}
            </span>
            {showDetails ? (
              <ChevronUp className="w-3.5 h-3.5" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5" />
            )}
          </button>

          {showDetails && (
            <ul className="mt-3 space-y-2 p-4 rounded-xl bg-brand-cream/80 dark:bg-brand-darkBg/70 border border-brand-primary/10 dark:border-brand-darkBorder">
              {project.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-xs sm:text-sm text-brand-charcoal/85 dark:text-brand-cream/85 leading-relaxed"
                >
                  <CheckCircle2 className="w-4 h-4 text-brand-secondary dark:text-emerald-400 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Technologies utilisées */}
        <div className="mt-auto pt-5">
          <div className="pt-4 border-t border-brand-primary/10 dark:border-brand-darkBorder flex flex-wrap gap-1.5">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 rounded-lg text-xs font-mono font-semibold bg-brand-cream dark:bg-brand-darkBg text-brand-primary dark:text-brand-cream border border-brand-primary/12 dark:border-brand-darkBorder"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Barre d'actions épurée : Application déployée + Code source GitHub */}
          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            {hasLiveLink && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-brand-orange text-brand-charcoal hover:bg-brand-orange/90 transition-all shadow-sm hover:-translate-y-0.5"
              >
                <Globe className="w-4 h-4" />
                <span>Voir l’application</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}

            {hasGithubLink ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all hover:-translate-y-0.5 ${
                  hasLiveLink
                    ? 'bg-brand-cream dark:bg-brand-darkBg text-brand-primary dark:text-brand-cream border border-brand-primary/20 dark:border-brand-darkBorder hover:border-brand-primary dark:hover:border-brand-orange'
                    : 'bg-brand-primary text-brand-cream hover:bg-brand-secondary dark:bg-brand-secondary dark:hover:bg-brand-secondary/80 shadow-sm'
                }`}
              >
                <Github className="w-4 h-4" />
                <span>Code source GitHub</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-75" />
              </a>
            ) : (
              <div className="flex flex-wrap items-center justify-between w-full gap-2">
                <span
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold bg-brand-cream dark:bg-brand-darkBg text-brand-charcoal/70 dark:text-brand-cream/70 border border-brand-primary/12 dark:border-brand-darkBorder select-none"
                  title="Le dépôt public de ce projet sera publié prochainement"
                >
                  <Clock className="w-3.5 h-3.5 text-brand-orange" />
                  <span>Code source bientôt disponible</span>
                </span>

                <a
                  href={PROFILE_DATA.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-brand-primary dark:text-emerald-400 hover:underline"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>Profil GitHub</span>
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </article>
  );
};
