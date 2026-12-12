import React, { useState } from 'react';
import {
  Award,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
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
  const [expandedEdu, setExpandedEdu] = useState<Record<string, boolean>>({});
  const [showEngagementDetails, setShowEngagementDetails] = useState(false);

  const toggleEdu = (id: string) => {
    setExpandedEdu((prev) => ({ ...prev, [id]: !prev[id] }));
  };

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
            title="Parcours académique et spécialisation Data"
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {EDUCATION_DATA.map((edu, idx) => {
              const isObtained = edu.statusTone === 'obtained';
              const isOpen = Boolean(expandedEdu[edu.id]);

              return (
                <RevealOnScroll key={edu.id} delayMs={idx * 90} className="flex">
                  <article className="w-full rounded-2xl bg-surface dark:bg-dark-surface border border-hairline dark:border-dark-border p-6 sm:p-8 flex flex-col justify-between hover:border-forest/30 dark:hover:border-emerald-500/35 transition-colors">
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

                      {isOpen && (
                        <div className="mt-4 space-y-4">
                          <p className="text-sm text-ink-secondary dark:text-dark-secondary leading-relaxed">
                            {edu.description}
                          </p>
                          <ul className="space-y-2 pt-3 border-t border-hairline dark:border-dark-border">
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
                        </div>
                      )}
                    </div>

                    <div className="mt-6 pt-4 border-t border-hairline dark:border-dark-border flex flex-wrap items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => toggleEdu(edu.id)}
                        aria-expanded={isOpen}
                        className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-forest dark:text-emerald-400 hover:text-forest-secondary transition-colors"
                      >
                        <span>{isOpen ? 'Réduire' : 'Lire la suite'}</span>
                        {isOpen ? (
                          <ChevronUp className="w-4 h-4" />
                        ) : (
                          <ChevronDown className="w-4 h-4" />
                        )}
                      </button>

                      {edu.certificateUrl && (
                        <a
                          href={edu.certificateUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-forest dark:text-emerald-400 hover:underline"
                        >
                          <span>Certificat PDF</span>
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
            title="Implication au sein de l’UASZ AI Community"
          />

          <RevealOnScroll>
            <div className="rounded-2xl bg-canvas dark:bg-dark-canvas border border-hairline dark:border-dark-border p-6 sm:p-9">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md text-xs font-mono font-medium bg-surface dark:bg-dark-surface text-forest dark:text-emerald-400 border border-hairline dark:border-dark-border mb-3">
                    <Users className="w-3.5 h-3.5" />
                    <span>{ENGAGEMENT_DATA.period}</span>
                  </div>

                  <h3 className="font-display text-xl sm:text-2xl font-extrabold text-ink dark:text-dark-ink">
                    {ENGAGEMENT_DATA.role}
                  </h3>
                  <p className="mt-1 text-sm sm:text-base font-bold text-forest-secondary dark:text-emerald-400">
                    {ENGAGEMENT_DATA.organization}
                  </p>
                  <p className="mt-1 text-xs text-ink-muted dark:text-dark-muted inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 shrink-0" />
                    <span>{ENGAGEMENT_DATA.location}</span>
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setShowEngagementDetails((prev) => !prev)}
                  aria-expanded={showEngagementDetails}
                  className="self-start md:self-center inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold bg-surface dark:bg-dark-surface text-forest dark:text-emerald-400 border border-hairline dark:border-dark-border hover:border-forest/40 transition-colors"
                >
                  <span>{showEngagementDetails ? 'Réduire' : 'Lire la suite'}</span>
                  {showEngagementDetails ? (
                    <ChevronUp className="w-4 h-4" />
                  ) : (
                    <ChevronDown className="w-4 h-4" />
                  )}
                </button>
              </div>

              {showEngagementDetails && (
                <div className="mt-6 pt-6 border-t border-hairline dark:border-dark-border space-y-5">
                  <p className="text-sm text-ink-secondary dark:text-dark-secondary leading-relaxed max-w-3xl">
                    {ENGAGEMENT_DATA.summary}
                  </p>

                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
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
              )}
            </div>
          </RevealOnScroll>
        </div>
      </section>
    </>
  );
};
