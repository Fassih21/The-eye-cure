import { Link } from "@tanstack/react-router";

export function Logo({ variant = "dark" }: { variant?: "dark" | "light" }) {
  const primary = variant === "dark" ? "text-brand-navy" : "text-white";
  const accent = "text-brand-teal";
  return (
    <Link to="/" className="flex items-center gap-2.5 group">
      <svg viewBox="0 0 48 32" className="h-8 w-12" aria-hidden="true">
        <path
          d="M2 20 C 10 6, 38 6, 46 20"
          stroke="currentColor"
          strokeWidth="3"
          fill="none"
          className={primary}
          strokeLinecap="round"
        />
        <path
          d="M4 24 C 12 30, 36 30, 44 24"
          stroke="currentColor"
          strokeWidth="3"
          fill="none"
          className={accent}
          strokeLinecap="round"
        />
        <circle cx="24" cy="17" r="5" className={`fill-current ${primary}`} />
        <circle cx="22" cy="15" r="1.5" fill="white" />
      </svg>
      <div className="flex flex-col leading-none">
        <span className={`font-serif text-lg font-semibold tracking-tight ${primary}`}>
          The Eye Cure
        </span>
        <span className={`text-[10px] uppercase tracking-[0.18em] ${accent}`}>
          Eye Clinic · Lahore
        </span>
      </div>
    </Link>
  );
}
