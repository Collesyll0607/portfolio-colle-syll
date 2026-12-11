import React from 'react';
import {
  BrainCircuit,
  Code2,
  Database,
  Network,
  Workflow,
  Wrench,
} from 'lucide-react';
import { SKILL_GROUPS, SkillGroup } from '../data/portfolioData';
import { SectionHeading } from '../components/SectionHeading';
import { RevealOnScroll } from '../components/RevealOnScroll';

const GROUP_ICONS: Record<SkillGroup['iconName'], React.FC<{ className?: string }>> = {
  Code2,
  Workflow,
  BrainCircuit,
  Database,
  Network,
  Wrench,
};

export const SkillsSection: React.FC = () => {
  return (
    <section
      id="competences"
      className="py-20 sm:py-28 bg-canvas dark:bg-dark-canvas border-b border-hairline dark:border-dark-border"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeading
          index="02"
          eyebrow="Compétences"
          title="Environnement technique organisé par domaine"
          subtitle="Une présentation claire et mesurée des langages, outils et concepts mobilisés à travers mes projets applicatifs, ma certification Data Engineering et ma formation universitaire — sans barres de progression artificielles."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SKILL_GROUPS.map((group, index) => {
            const Icon = GROUP_ICONS[group.iconName];
            return (
              <RevealOnScroll key={group.id} delayMs={Math.min(index * 60, 240)} className="flex">
                <div className="w-full rounded-xl bg-surface dark:bg-dark-surface border border-hairline dark:border-dark-border p-6 sm:p-7 flex flex-col justify-between transition-colors hover:border-forest/30 dark:hover:border-emerald-500/30">
                  <div>
                    {/* En-tête de catégorie */}
                    <div className="flex items-start justify-between gap-4 mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-forest-muted dark:bg-dark-canvas text-forest dark:text-emerald-400 flex items-center justify-center shrink-0 border border-forest/10 dark:border-dark-border">
                          <Icon className="w-5 h-5" />
                        </div>
                        <h3 className="font-display text-lg font-bold text-ink dark:text-dark-ink">
                          {group.title}
                        </h3>
                      </div>
                      <span className="font-mono text-[11px] text-ink-muted dark:text-dark-muted shrink-0 mt-1">
                        {group.items.length} éléments
                      </span>
                    </div>

                    <p className="text-sm text-ink-secondary dark:text-dark-secondary leading-relaxed mb-5">
                      {group.summary}
                    </p>

                    {/* Technologies sobres */}
                    <div className="flex flex-wrap gap-2">
                      {group.items.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1.5 rounded-md text-xs sm:text-[13px] font-medium bg-canvas dark:bg-dark-canvas text-ink dark:text-dark-ink border border-hairline dark:border-dark-border"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Contexte honnête d'utilisation */}
                  <div className="mt-6 pt-4 border-t border-hairline dark:border-dark-border flex items-center justify-between text-xs text-ink-muted dark:text-dark-muted">
                    <span>Contexte de pratique</span>
                    <span className="font-medium text-forest-secondary dark:text-emerald-400">
                      {group.practiceNote}
                    </span>
                  </div>
                </div>
              </RevealOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
};
