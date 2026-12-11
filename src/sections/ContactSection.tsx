import React, { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Github,
  Globe,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { PROFILE_DATA } from '../data/portfolioData';
import { SectionHeading } from '../components/SectionHeading';
import { RevealOnScroll } from '../components/RevealOnScroll';

export const ContactSection: React.FC = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE_DATA.contact.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      // Fallback silencieux si le presse-papiers est restreint
    }
  };

  return (
    <section
      id="contact"
      className="py-20 sm:py-28 bg-canvas dark:bg-dark-canvas"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeading
          index="06"
          eyebrow="Contact"
          title="Échangeons autour de vos projets et opportunités"
          subtitle={PROFILE_DATA.contact.ctaText}
        />

        <RevealOnScroll>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Carte principale d'action directe par e-mail (7 cols) */}
            <div className="lg:col-span-7 rounded-2xl bg-surface dark:bg-dark-surface border border-hairline dark:border-dark-border p-7 sm:p-10 flex flex-col justify-between shadow-card">
              <div className="space-y-4">
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-forest-secondary dark:text-emerald-400">
                  Prise de contact directe
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-ink dark:text-dark-ink leading-tight">
                  Discutons d’un stage, d’un poste junior ou d’une collaboration technique.
                </h3>
                <p className="text-sm sm:text-base text-ink-secondary dark:text-dark-secondary leading-relaxed max-w-xl">
                  Je réponds directement par e-mail et par téléphone pour toute opportunité en
                  Data Engineering, Intelligence Artificielle ou développement applicatif.
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-hairline dark:border-dark-border flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${PROFILE_DATA.contact.email}?subject=${encodeURIComponent(
                    'Contact depuis le portfolio — Collé Syll'
                  )}`}
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-lg text-sm font-semibold bg-forest text-white hover:bg-forest-secondary transition-colors shadow-subtle"
                >
                  <Mail className="w-4 h-4" />
                  <span>Envoyer un e-mail</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg text-sm font-semibold bg-canvas dark:bg-dark-canvas text-ink dark:text-dark-ink border border-hairline dark:border-dark-border hover:border-forest/40 transition-colors"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-4 h-4 text-forest-secondary dark:text-emerald-400" />
                      <span>Adresse copiée</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-ink-muted" />
                      <span>Copier l’adresse e-mail</span>
                    </>
                  )}
                </button>

                <a
                  href={PROFILE_DATA.cvUrl}
                  download={PROFILE_DATA.cvFileName}
                  className="inline-flex items-center gap-2 px-3 py-2 text-sm font-medium text-ink-secondary dark:text-dark-secondary hover:text-forest dark:hover:text-emerald-400 transition-colors underline underline-offset-4 decoration-hairline hover:decoration-forest"
                >
                  <Download className="w-4 h-4" />
                  <span>CV (PDF)</span>
                </a>
              </div>
            </div>

            {/* Coordonnées & Liens structurés (5 cols) */}
            <div className="lg:col-span-5 rounded-2xl bg-surface dark:bg-dark-surface border border-hairline dark:border-dark-border p-7 sm:p-8 flex flex-col justify-between">
              <div className="divide-y divide-hairline dark:divide-dark-border">
                {/* Email */}
                <a
                  href={`mailto:${PROFILE_DATA.contact.email}`}
                  className="py-4 first:pt-0 flex items-center justify-between gap-3 group"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <Mail className="w-4 h-4 text-forest-secondary dark:text-emerald-400 shrink-0" />
                    <div className="min-w-0">
                      <span className="block font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted dark:text-dark-muted">
                        E-mail
                      </span>
                      <span className="block text-sm font-semibold text-ink dark:text-dark-ink group-hover:text-forest dark:group-hover:text-emerald-400 transition-colors truncate">
                        {PROFILE_DATA.contact.email}
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-ink-muted group-hover:text-forest dark:group-hover:text-emerald-400 shrink-0 transition-colors" />
                </a>

                {/* Téléphone */}
                <a
                  href={PROFILE_DATA.contact.phoneHref}
                  className="py-4 flex items-center justify-between gap-3 group"
                >
                  <div className="flex items-center gap-3.5">
                    <Phone className="w-4 h-4 text-forest-secondary dark:text-emerald-400 shrink-0" />
                    <div>
                      <span className="block font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted dark:text-dark-muted">
                        Téléphone
                      </span>
                      <span className="block text-sm font-semibold text-ink dark:text-dark-ink group-hover:text-forest dark:group-hover:text-emerald-400 transition-colors">
                        {PROFILE_DATA.contact.phone}
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-ink-muted group-hover:text-forest dark:group-hover:text-emerald-400 shrink-0 transition-colors" />
                </a>

                {/* GitHub */}
                <a
                  href={PROFILE_DATA.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-4 flex items-center justify-between gap-3 group"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <Github className="w-4 h-4 text-forest-secondary dark:text-emerald-400 shrink-0" />
                    <div className="min-w-0">
                      <span className="block font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted dark:text-dark-muted">
                        GitHub
                      </span>
                      <span className="block text-sm font-semibold text-ink dark:text-dark-ink group-hover:text-forest dark:group-hover:text-emerald-400 transition-colors truncate">
                        {PROFILE_DATA.contact.githubDisplay}
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-ink-muted group-hover:text-forest dark:group-hover:text-emerald-400 shrink-0 transition-colors" />
                </a>

                {/* LinkedIn (uniquement si renseigné) */}
                {PROFILE_DATA.contact.linkedin && (
                  <a
                    href={PROFILE_DATA.contact.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-4 flex items-center justify-between gap-3 group"
                  >
                    <div className="flex items-center gap-3.5">
                      <Linkedin className="w-4 h-4 text-forest-secondary dark:text-emerald-400 shrink-0" />
                      <div>
                        <span className="block font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted dark:text-dark-muted">
                          LinkedIn
                        </span>
                        <span className="block text-sm font-semibold text-ink dark:text-dark-ink group-hover:text-forest dark:group-hover:text-emerald-400 transition-colors">
                          Profil LinkedIn
                        </span>
                      </div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-ink-muted group-hover:text-forest dark:group-hover:text-emerald-400 shrink-0 transition-colors" />
                  </a>
                )}

                {/* Portfolio */}
                <a
                  href={PROFILE_DATA.portfolioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-4 flex items-center justify-between gap-3 group"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <Globe className="w-4 h-4 text-forest-secondary dark:text-emerald-400 shrink-0" />
                    <div className="min-w-0">
                      <span className="block font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted dark:text-dark-muted">
                        Portfolio
                      </span>
                      <span className="block text-sm font-semibold text-ink dark:text-dark-ink group-hover:text-forest dark:group-hover:text-emerald-400 transition-colors truncate">
                        collesyll0607.github.io
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-ink-muted group-hover:text-forest dark:group-hover:text-emerald-400 shrink-0 transition-colors" />
                </a>

                {/* Localisation */}
                <div className="pt-4 flex items-center gap-3.5">
                  <MapPin className="w-4 h-4 text-forest-secondary dark:text-emerald-400 shrink-0" />
                  <div>
                    <span className="block font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted dark:text-dark-muted">
                      Localisation
                    </span>
                    <span className="block text-sm font-semibold text-ink dark:text-dark-ink">
                      {PROFILE_DATA.contact.location}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
};
