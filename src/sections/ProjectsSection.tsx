import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Code2,
  ExternalLink,
  Github,
  Globe,
  Layers,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import {
  FLAGSHIP_PROJECTS,
  PROFILE_DATA,
  SECONDARY_PROJECTS,
} from '../data/portfolioData';
import { ProjectVisual } from '../assets/ProjectSchematics';
import { RevealOnScroll } from '../components/RevealOnScroll';

const SHORT_TAB_LABELS: Record<string, string> = {
  edepot: 'E-Dépôt',
  'mamacare-ia': 'MamaCare IA',
  'youtube-pipeline': 'YouTube Data',
  'prediction-loyers': 'Loyers ML',
};

export const ProjectsSection: React.FC = () => {
  const [activeId, setActiveId] = useState<string>(FLAGSHIP_PROJECTS[0].id);
  const activeProject =
    FLAGSHIP_PROJECTS.find((p) => p.id === activeId) || FLAGSHIP_PROJECTS[0];

  return (
    <section
      id="projets"
      className="py-20 sm:py-28 bg-canvas dark:bg-dark-canvas border-b border-hairline dark:border-dark-border"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Conteneur Bento Showcase blanc épuré (Style Référence 3) */}
        <RevealOnScroll>
          <div className="rounded-3xl bg-surface dark:bg-dark-surface border border-hairline dark:border-dark-border p-6 sm:p-10 lg:p-12 shadow-bento">
            {/* En-tête avec barre verticale d'accent (Style Référence 3 : | Our Work Speaks For Itself) */}
            <div className="max-w-2xl mb-10">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-muted dark:text-dark-muted mb-2">
                Réalisations sélectionnées
              </p>
              <div className="flex items-start gap-3.5">
                <span
                  aria-hidden="true"
                  className="w-[3px] h-8 sm:h-9 rounded-full bg-forest dark:bg-emerald-400 shrink-0 mt-1"
                />
                <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-ink dark:text-dark-ink">
                  Mes projets parlent d&apos;eux-mêmes
                </h2>
              </div>
              <p className="mt-3.5 text-sm sm:text-base text-ink-secondary dark:text-dark-secondary leading-relaxed">
                Chaque réalisation répond à une problématique concrète — du transport agricole en
                Casamance à la prévention santé, jusqu&apos;aux pipelines Data et au Machine Learning.
              </p>
            </div>

            {/* Barre Showcase + Switcher de projets en pilules (Style Référence 3) */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 mb-6 border-b border-hairline dark:border-dark-border">
              <div>
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-muted dark:text-dark-muted">
                  Showcase · Projet {activeProject.index} / 0{FLAGSHIP_PROJECTS.length}
                </p>
                <div className="flex items-center gap-2.5 mt-1">
                  <span
                    aria-hidden="true"
                    className="w-[2.5px] h-5 rounded-full bg-forest-bright"
                  />
                  <h3 className="font-display text-lg sm:text-xl font-bold text-ink dark:text-dark-ink">
                    {SHORT_TAB_LABELS[activeProject.id] || activeProject.title}
                  </h3>
                  <span className="hidden sm:inline-block px-2.5 py-0.5 rounded-full text-[11px] font-mono font-medium bg-forest-muted dark:bg-dark-canvas text-forest dark:text-emerald-400">
                    {activeProject.categoryLabel}
                  </span>
                </div>
              </div>

              {/* Switcher interactif des 4 projets phares */}
              <div
                className="flex flex-wrap items-center gap-1.5"
                role="tablist"
                aria-label="Choisir un projet à explorer"
              >
                {FLAGSHIP_PROJECTS.map((project) => {
                  const isActive = project.id === activeProject.id;
                  return (
                    <button
                      key={project.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveId(project.id)}
                      className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
                        isActive
                          ? 'bg-[#128C63] text-white shadow-sm'
                          : 'text-ink-secondary dark:text-dark-secondary hover:text-ink dark:hover:text-dark-ink hover:bg-canvas dark:hover:bg-dark-canvas'
                      }`}
                    >
                      {SHORT_TAB_LABELS[project.id]}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* GRILLE BENTO 2 RANGÉES (EXACTEMENT COMME RÉFÉRENCE 3) */}
            <div key={activeProject.id} className="space-y-5">
              {/* RANGÉE 1 : Carte Visuel (5 cols) + Carte Problème & Solution (7 cols) */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                {/* Bento Card 1A : Identité & Architecture visuelle */}
                <div className="lg:col-span-5 rounded-2xl bg-canvas/80 dark:bg-dark-canvas border border-hairline dark:border-dark-border p-5 sm:p-6 flex flex-col justify-between">
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="flex items-center gap-2.5">
                      <span className="w-8 h-8 rounded-full bg-[#128C63] text-white flex items-center justify-center font-mono text-xs font-bold">
                        {activeProject.index}
                      </span>
                      <span className="font-display font-bold text-sm text-ink dark:text-dark-ink">
                        {SHORT_TAB_LABELS[activeProject.id]}
                      </span>
                    </div>
                    <span className="font-mono text-[11px] font-medium text-forest-secondary dark:text-emerald-400">
                      {activeProject.keyFact}
                    </span>
                  </div>

                  <div className="rounded-xl overflow-hidden border border-hairline dark:border-dark-border bg-surface">
                    <ProjectVisual type={activeProject.visualType} />
                  </div>
                </div>

                {/* Bento Card 1B : Présentation, Problème & Solution */}
                <div className="lg:col-span-7 rounded-2xl bg-canvas/80 dark:bg-dark-canvas border border-hairline dark:border-dark-border p-6 sm:p-7 flex flex-col justify-between">
                  <div>
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-forest-secondary dark:text-emerald-400">
                      {activeProject.subtitle}
                    </p>
                    <h4 className="mt-1.5 font-display text-xl sm:text-2xl font-extrabold text-ink dark:text-dark-ink leading-snug">
                      {activeProject.title}
                    </h4>
                    <p className="mt-3 text-sm sm:text-[15px] text-ink-secondary dark:text-dark-secondary leading-relaxed">
                      {activeProject.shortDescription}
                    </p>

                    <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="p-4 rounded-xl bg-surface dark:bg-dark-surface border border-hairline dark:border-dark-border">
                        <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-muted dark:text-dark-muted mb-1.5">
                          Problème adressé
                        </p>
                        <p className="text-xs sm:text-[13px] text-ink-secondary dark:text-dark-secondary leading-relaxed">
                          {activeProject.problem}
                        </p>
                      </div>

                      <div className="p-4 rounded-xl bg-surface dark:bg-dark-surface border border-hairline dark:border-dark-border">
                        <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-forest-secondary dark:text-emerald-400 mb-1.5">
                          Solution développée
                        </p>
                        <p className="text-xs sm:text-[13px] text-ink-secondary dark:text-dark-secondary leading-relaxed">
                          {activeProject.solution}
                        </p>
                      </div>
                    </div>
                  </div>

                  {activeProject.ethicalNote && (
                    <div className="mt-4 flex items-start gap-2.5 p-3.5 rounded-xl bg-surface dark:bg-dark-surface border border-forest/20 dark:border-dark-border text-xs text-ink-secondary dark:text-dark-secondary">
                      <ShieldCheck className="w-4 h-4 text-[#128C63] shrink-0 mt-0.5" />
                      <p className="leading-relaxed">{activeProject.ethicalNote}</p>
                    </div>
                  )}
                </div>
              </div>

              {/* RANGÉE 2 : 3 Cartes Bento égales (Contribution · Fonctionnalités · Stack) */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {/* Bento Card 2A : Contribution */}
                <div className="rounded-2xl bg-canvas/80 dark:bg-dark-canvas border border-hairline dark:border-dark-border p-5 sm:p-6 flex flex-col justify-between">
                  <div className="rounded-xl bg-[#128C63] text-white p-4 mb-5">
                    <div className="flex items-center justify-between text-xs font-mono opacity-85 mb-1">
                      <span>Rôle technique</span>
                      <Code2 className="w-4 h-4" />
                    </div>
                    <p className="font-display font-bold text-base">
                      {activeProject.category === 'fullstack'
                        ? 'Frontend & Backend'
                        : activeProject.id === 'mamacare-ia'
                        ? 'Frontend, Backend & Tests'
                        : activeProject.id === 'youtube-pipeline'
                        ? 'Architecture Pipeline & BI'
                        : 'Modélisation ML & Gradio'}
                    </p>
                  </div>

                  <div>
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-muted dark:text-dark-muted">
                      Ma contribution
                    </p>
                    <h5 className="mt-1 font-display text-base font-bold text-ink dark:text-dark-ink">
                      Implémentation concrète
                    </h5>
                    <p className="mt-2 text-xs sm:text-[13px] text-ink-secondary dark:text-dark-secondary leading-relaxed">
                      {activeProject.contribution}
                    </p>
                  </div>
                </div>

                {/* Bento Card 2B : Fonctionnalités principales */}
                <div className="rounded-2xl bg-canvas/80 dark:bg-dark-canvas border border-hairline dark:border-dark-border p-5 sm:p-6 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-muted dark:text-dark-muted">
                        Fonctionnalités clés
                      </p>
                      <Layers className="w-4 h-4 text-[#128C63]" />
                    </div>
                    <h5 className="font-display text-base font-bold text-ink dark:text-dark-ink mb-3">
                      Ce que fait la solution
                    </h5>
                    <ul className="space-y-2">
                      {activeProject.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2 text-xs text-ink-secondary dark:text-dark-secondary leading-relaxed"
                        >
                          <Check className="w-3.5 h-3.5 text-[#128C63] shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Bento Card 2C : Stack Technique & Accès */}
                <div className="rounded-2xl bg-canvas/80 dark:bg-dark-canvas border border-hairline dark:border-dark-border p-5 sm:p-6 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-muted dark:text-dark-muted">
                        Technologies vérifiées
                      </p>
                      <Sparkles className="w-4 h-4 text-[#128C63]" />
                    </div>
                    <h5 className="font-display text-base font-bold text-ink dark:text-dark-ink mb-3.5">
                      Stack technique
                    </h5>
                    <div className="flex flex-wrap gap-1.5">
                      {activeProject.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-md text-xs font-mono font-medium bg-surface dark:bg-dark-surface text-ink dark:text-dark-ink border border-hairline dark:border-dark-border"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 pt-4 border-t border-hairline dark:border-dark-border flex flex-col gap-2">
                    {activeProject.liveUrl && (
                      <a
                        href={activeProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-between px-3.5 py-2 rounded-lg text-xs font-semibold bg-surface dark:bg-dark-surface text-forest dark:text-emerald-400 border border-forest/20 dark:border-dark-border hover:border-forest transition-colors"
                      >
                        <span className="inline-flex items-center gap-1.5">
                          <Globe className="w-3.5 h-3.5" />
                          Ouvrir la démo en ligne
                        </span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                    <a
                      href={activeProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-between px-3.5 py-2 rounded-lg text-xs font-semibold bg-surface dark:bg-dark-surface text-ink dark:text-dark-ink border border-hairline dark:border-dark-border hover:border-forest/40 transition-colors"
                    >
                      <span className="inline-flex items-center gap-1.5">
                        <Github className="w-3.5 h-3.5" />
                        Consulter le dépôt GitHub
                      </span>
                      <ExternalLink className="w-3.5 h-3.5 opacity-60" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Barre d'action centrée en bas du Showcase (Style Référence 3 : Read case study | [View all >]) */}
            <div className="mt-8 pt-6 border-t border-hairline dark:border-dark-border flex flex-wrap items-center justify-center gap-4">
              <a
                href={activeProject.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs sm:text-sm font-semibold text-ink-secondary dark:text-dark-secondary hover:text-forest dark:hover:text-emerald-400 transition-colors"
              >
                Code source GitHub
              </a>

              {activeProject.liveUrl && (
                <a
                  href={activeProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold bg-[#141A17] dark:bg-emerald-500 text-white dark:text-black hover:bg-forest dark:hover:bg-emerald-400 transition-colors"
                >
                  <span>Voir la démo</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>
        </RevealOnScroll>

        {/* Autres réalisations complémentaires */}
        <RevealOnScroll delayMs={100}>
          <div className="mt-14">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-forest-secondary dark:text-emerald-400 font-semibold">
                  Autres réalisations
                </p>
                <h3 className="mt-1 font-display text-xl font-bold text-ink dark:text-dark-ink">
                  Projets complémentaires en BI, Mobile et Architecture
                </h3>
              </div>

              <a
                href={PROFILE_DATA.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest dark:text-emerald-400 hover:underline shrink-0"
              >
                <Github className="w-4 h-4" />
                <span>Tous les dépôts GitHub</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {SECONDARY_PROJECTS.map((item) => (
                <article
                  key={item.id}
                  className="rounded-2xl bg-surface dark:bg-dark-surface border border-hairline dark:border-dark-border p-5 sm:p-6 flex flex-col justify-between shadow-subtle hover:border-forest/35 dark:hover:border-emerald-500/35 transition-colors"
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
                          className="px-2 py-0.5 rounded text-[11px] font-mono bg-canvas dark:bg-dark-canvas text-ink-secondary dark:text-dark-secondary border border-hairline dark:border-dark-border"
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
