import type { ReactNode } from "react";

export function PageHero({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  children?: ReactNode;
}) {
  return (
    <section className="bg-gradient-to-b from-brand-navy to-brand-navy/95 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        {eyebrow && (
          <p className="text-xs uppercase tracking-[0.24em] text-brand-teal font-semibold">
            {eyebrow}
          </p>
        )}
        <h1 className="mt-3 font-serif text-4xl md:text-5xl font-semibold leading-tight max-w-3xl">
          {title}
        </h1>
        {description && (
          <p className="mt-4 max-w-2xl text-base md:text-lg text-white/75 leading-relaxed">
            {description}
          </p>
        )}
        {children && <div className="mt-6">{children}</div>}
      </div>
    </section>
  );
}
