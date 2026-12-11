import React from 'react';
import {
  Award,
  Check,
  CheckCircle2,
  Clock,
  ExternalLink,
  GraduationCap,
  MapPin,
  Users,
} from 'lucide-react';
import { EDUCATION_DATA, ENGAGEMENT_DATA } from '../data/portfolioData';
import { SectionHeading } from '../components/SectionHeading';
import { RevealOnScroll } from '../components/RevealOnScroll';

export const ExperienceSection: React.FC = () => {
  return (
    <>
      {/* SECTION 04 : FORMATION & CERTIFICATIONS */}
      <section
        id="formation"
        className="py-20 sm:py-28 bg-canvas dark:bg-dark-canvas border-b border-hairline dark:border-dark-border"
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <SectionHeading
            index="04"
            eyebrow="Formation & Certifications"
            title="Un socle académique en ingénierie complété par une spécialisation Data"
            subtitle="Parcours universitaire en Ingénierie Informatique et certification spécialisée en Data Engineering."
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {EDUCATION_DATA.map((edu, idx) => {
              const isObtained = edu.statusTone === 'obtained';
              return (
                <RevealOnScroll key={edu.id} delayMs={idx * 90} className="flex">
                  <article className="w-full rounded-xl bg-surface dark:bg-dark-surface border border-hairline dark:border-dark-border p-6 sm:p-8 flex flex-col justify-between hover:border-forest/30 dark:hover:border-emerald-500/35 transition-colors">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                        <div className="w-10 h-10 rounded-lg bg-forest-muted dark:bg-dark-canvas text-forest dark:text-emerald-400 flex items-center justify-center border border-forest/10 dark:border-dark-border">
                          {isObtained ? (
                            <Award className="w-5 h-5" />
                          ) : (
                            <GraduationCap className="w-5 h-5" />
                          )}
                        </div>

                        <span className="font-mono text-xs font-semibold text-ink-muted dark:text-dark-muted">
                          {edu.period}
                        </span>
                      </div>

                      <h3 className="font-display text-xl font-extrabold text-ink dark:text-dark-ink">
                        {edu.title}
                      </h3>
                      <p className="mt-1 text-sm font-semibold text-forest-secondary dark:text-emerald-400">
                        {edu.institution}
                      </p>
                      <p className="mt-1 text-xs text-ink-muted dark:text-dark-muted inline-flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5" />
                        <span>{edu.location}</span>
                      </p>

                      {/* Statut clair et honnête */}
                      <div className="mt-4">
                        <span
                          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-medium border ${
                            isObtained
                              ? 'bg-forest-muted text-forest dark:bg-emerald-950/60 dark:text-emerald-300 border-forest/20 dark:border-emerald-800'
                              : 'bg-canvas text-ink-secondary dark:bg-dark-canvas dark:text-dark-secondary border-hairline dark:border-dark-border'
                          }`}
                        >
                          {isObtained ? (
                            <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                          ) : (
                            <Clock className="w-3.5 h-3.5 shrink-0" />
                          )}
                          <span>{edu.statusLabel}</span>
                        </span>
                      </div>

                      <p className="mt-4 text-sm text-ink-secondary dark:text-dark-secondary leading-relaxed">
                        {edu.description}
                      </p>
                    </div>

                    <div className="mt-6 pt-5 border-t border-hairline dark:border-dark-border space-y-4">
                      <ul className="space-y-2">
                        {edu.details.map((detail) => (
                          <li
                            key={detail}
                            className="flex items-start gap-2 text-xs sm:text-sm text-ink-secondary dark:text-dark-secondary"
                          >
                            <Check className="w-4 h-4 text-forest-secondary dark:text-emerald-400 shrink-0 mt-0.5" />
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>

                      {edu.certificateUrl && (
                        <a
                          href={edu.certificateUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-forest dark:text-emerald-400 hover:underline pt-1"
                        >
                          <span>Consulter le certificat (PDF)</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </article>
                </RevealOnScroll>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 05 : ENGAGEMENT & RESPONSABILITÉS */}
      <section
        id="engagement"
        className="py-20 sm:py-28 bg-surface dark:bg-dark-surface border-b border-hairline dark:border-dark-border"
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <SectionHeading
            index="05"
            eyebrow="Engagement & Responsabilités"
            title="Leadership communautaire et promotion de l’inclusion dans la Tech"
          />

          <RevealOnScroll>
            <div className="rounded-2xl bg-canvas dark:bg-dark-canvas border border-hairline dark:border-dark-border p-6 sm:p-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                {/* Colonne Rôle */}
                <div className="lg:col-span-5 space-y-4">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md text-xs font-mono font-medium bg-surface dark:bg-dark-surface text-forest dark:text-emerald-400 border border-hairline dark:border-dark-border">
                    <Users className="w-3.5 h-3.5" />
                    <span>{ENGAGEMENT_DATA.period}</span>
                  </div>

                  <div>
                    <h3 className="font-display text-2xl font-extrabold text-ink dark:text-dark-ink">
                      {ENGAGEMENT_DATA.role}
                    </h3>
                    <p className="mt-1 text-base font-bold text-forest-secondary dark:text-emerald-400">
                      {ENGAGEMENT_DATA.organization}
                    </p>
                    <p className="mt-1.5 text-xs text-ink-muted dark:text-dark-muted inline-flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 shrink-0" />
                      <span>{ENGAGEMENT_DATA.location}</span>
                    </p>
                  </div>

                  <p className="text-sm text-ink-secondary dark:text-dark-secondary leading-relaxed pt-2">
                    {ENGAGEMENT_DATA.summary}
                  </p>
                </div>

                {/* Colonne Missions */}
                <div className="lg:col-span-7 lg:border-l lg:border-hairline dark:lg:border-dark-border lg:pl-10 space-y-4">
                  <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted dark:text-dark-muted">
                    Missions principales
                  </p>

                  <ul className="space-y-3.5">
                    {ENGAGEMENT_DATA.missions.map((mission) => (
                      <li
                        key={mission}
                        className="flex items-start gap-3 p-4 rounded-xl bg-surface dark:bg-dark-surface border border-hairline dark:border-dark-border text-sm text-ink dark:text-dark-ink leading-relaxed"
                      >
                        <CheckCircle2 className="w-4 h-4 text-forest-secondary dark:text-emerald-400 shrink-0 mt-0.5" />
                        <span>{mission}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>
    </>
  );
};
