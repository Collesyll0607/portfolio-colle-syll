import React, { useEffect, useState } from 'react';
import { Download, Menu, Moon, Sun, X } from 'lucide-react';
import { NAV_ITEMS, PROFILE_DATA } from '../data/portfolioData';

interface NavbarProps {
  isDark: boolean;
  onToggleTheme: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ isDark, onToggleTheme }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16);

      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0;
      setScrollProgress(progress);

      const sectionIds = NAV_ITEMS.map((item) => item.href.replace('#', ''));
      const scrollPosition = window.scrollY + 180;

      let found = '';
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const element = document.getElementById(sectionIds[i]);
        if (element && element.offsetTop <= scrollPosition) {
          found = `#${sectionIds[i]}`;
          break;
        }
      }
      setActiveSection(found);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setActiveSection(href);
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-canvas/90 dark:bg-dark-canvas/90 backdrop-blur-md border-b border-hairline dark:border-dark-border py-3.5'
          : 'bg-transparent py-5'
      }`}
    >
      {/* Barre de progression très fine */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 h-[2px] bg-forest dark:bg-forest-secondary transition-[width] duration-150 ease-out"
        style={{ width: `${scrollProgress}%` }}
      />

      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <nav className="flex items-center justify-between" aria-label="Navigation principale">
          {/* Logo typographique sobre */}
          <a
            href="#accueil"
            onClick={() => handleNavClick('')}
            className="group flex items-center gap-3 focus:outline-none"
          >
            <span className="w-9 h-9 rounded-lg bg-forest text-white flex items-center justify-center font-display font-extrabold text-sm tracking-tight transition-colors group-hover:bg-forest-secondary">
              {PROFILE_DATA.initials}
            </span>
            <span className="font-display font-bold text-base tracking-tight text-ink dark:text-dark-ink">
              {PROFILE_DATA.fullName}
            </span>
          </a>

          {/* Navigation Desktop épurée */}
          <ul className="hidden lg:flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.href;
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => handleNavClick(item.href)}
                    className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                      isActive
                        ? 'text-forest dark:text-white bg-forest-muted dark:bg-dark-surface font-semibold'
                        : 'text-ink-secondary dark:text-dark-secondary hover:text-ink dark:hover:text-dark-ink hover:bg-black/[0.03] dark:hover:bg-white/[0.04]'
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Actions Desktop : Thème + CV discret */}
          <div className="hidden lg:flex items-center gap-2.5">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? 'Activer le mode clair' : 'Activer le mode sombre'}
              title={isDark ? 'Mode clair' : 'Mode sombre'}
              className="p-2 rounded-lg border border-hairline dark:border-dark-border bg-surface dark:bg-dark-surface text-ink-secondary dark:text-dark-secondary hover:text-ink dark:hover:text-dark-ink hover:border-forest/30 transition-colors"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <a
              href={PROFILE_DATA.cvUrl}
              download={PROFILE_DATA.cvFileName}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold border border-forest/25 dark:border-dark-border bg-surface dark:bg-dark-surface text-forest dark:text-dark-ink hover:bg-forest hover:text-white dark:hover:bg-forest-secondary dark:hover:border-forest-secondary transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>CV</span>
            </a>
          </div>

          {/* Boutons Mobile */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? 'Activer le mode clair' : 'Activer le mode sombre'}
              className="p-2 rounded-lg border border-hairline dark:border-dark-border bg-surface dark:bg-dark-surface text-ink dark:text-dark-ink"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label="Ouvrir ou fermer le menu"
              className="p-2 rounded-lg border border-hairline dark:border-dark-border bg-surface dark:bg-dark-surface text-ink dark:text-dark-ink"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </nav>

        {/* Menu Mobile */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-3 p-4 rounded-xl bg-surface dark:bg-dark-surface border border-hairline dark:border-dark-border shadow-card">
            <ul className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.href;
                return (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={() => handleNavClick(item.href)}
                      className={`block px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-forest-muted dark:bg-dark-canvas text-forest dark:text-white font-semibold'
                          : 'text-ink-secondary dark:text-dark-secondary hover:text-ink dark:hover:text-dark-ink'
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>

            <div className="mt-3 pt-3 border-t border-hairline dark:border-dark-border">
              <a
                href={PROFILE_DATA.cvUrl}
                download={PROFILE_DATA.cvFileName}
                onClick={() => setMobileMenuOpen(false)}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold bg-forest text-white hover:bg-forest-secondary transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>Télécharger mon CV (PDF)</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
