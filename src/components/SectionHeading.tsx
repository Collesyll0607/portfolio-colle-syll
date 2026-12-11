import React from 'react';

interface SectionHeadingProps {
  index?: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  index,
  eyebrow,
  title,
  subtitle,
}) => {
  return (
    <div className="max-w-3xl mb-12 sm:mb-14">
      <div className="flex items-center gap-2.5 mb-3">
        {index && (
          <span className="font-mono text-xs font-semibold text-forest-secondary dark:text-emerald-400">
            {index}
          </span>
        )}
        <span className="w-6 h-px bg-forest/30 dark:bg-emerald-400/40" aria-hidden="true" />
        <span className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-forest-secondary dark:text-emerald-400">
          {eyebrow}
        </span>
      </div>

      <h2 className="font-display text-2xl sm:text-3xl lg:text-[36px] font-extrabold tracking-tight text-ink dark:text-dark-ink leading-[1.18]">
        {title}
      </h2>

      {subtitle && (
        <p className="mt-4 text-base sm:text-[17px] text-ink-secondary dark:text-dark-secondary leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
};
