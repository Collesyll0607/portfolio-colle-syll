import React from 'react';
import { ArrowUp, Github, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { NAV_ITEMS, PROFILE_DATA } from '../data/portfolioData';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-forest text-white border-t border-forest-secondary/30">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/10">
          {/* Identité */}
          <div className="md:col-span-6 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-9 h-9 rounded-lg bg-white/10 text-white flex items-center justify-center font-display font-extrabold text-sm border border-white/15">
                {PROFILE_DATA.initials}
              </span>
              <div>
                <p className="font-display font-bold text-base text-white">
                  {PROFILE_DATA.fullName}
                </p>
                <p className="text-xs text-white/70">
                  {PROFILE_DATA.positioning}
                </p>
              </div>
            </div>

            <p className="text-sm text-white/75 leading-relaxed max-w-md">
              {PROFILE_DATA.heroHeadline}
            </p>

            <div className="flex items-center gap-2 text-xs text-white/65">
              <MapPin className="w-3.5 h-3.5 shrink-0" />
              <span>{PROFILE_DATA.location}</span>
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-white/55">
              Navigation
            </h3>
            <ul className="space-y-2 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-white/75 hover:text-white transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact direct */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-white/55">
              Contact &amp; Réseaux
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href={`mailto:${PROFILE_DATA.contact.email}`}
                  className="inline-flex items-center gap-2 text-white/80 hover:text-white transition-colors break-all"
                >
                  <Mail className="w-4 h-4 text-white/60 shrink-0" />
                  <span>{PROFILE_DATA.contact.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={PROFILE_DATA.contact.phoneHref}
                  className="inline-flex items-center gap-2 text-white/80 hover:text-white transition-colors"
                >
                  <Phone className="w-4 h-4 text-white/60 shrink-0" />
                  <span>{PROFILE_DATA.contact.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={PROFILE_DATA.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-white/80 hover:text-white transition-colors"
                >
                  <Github className="w-4 h-4 text-white/60 shrink-0" />
                  <span>{PROFILE_DATA.contact.githubDisplay}</span>
                </a>
              </li>
              {PROFILE_DATA.contact.linkedin && (
                <li>
                  <a
                    href={PROFILE_DATA.contact.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-white/80 hover:text-white transition-colors"
                  >
                    <Linkedin className="w-4 h-4 text-white/60 shrink-0" />
                    <span>LinkedIn</span>
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        {/* Bas de pied de page */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/60">
          <p>
            © {currentYear} {PROFILE_DATA.fullName}. Tous droits réservés.
          </p>

          <a
            href="#accueil"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/15 text-white font-medium transition-colors"
            aria-label="Retourner en haut de la page"
          >
            <span>Haut de page</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
};
