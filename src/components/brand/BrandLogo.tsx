import { Link } from "@tanstack/react-router";
import logoUrl from "@/assets/brand/janjua-logo.svg";

interface BrandLogoProps {
  compact?: boolean;
  className?: string;
}

export function BrandLogo({ compact = false, className = "" }: BrandLogoProps) {
  if (compact) {
    return (
      <Link to="/" className={`inline-flex items-center gap-3 ${className}`.trim()}>
        <div className="relative flex h-12 w-12 items-center justify-center overflow-hidden rounded-[1.1rem] border border-border bg-ivory shadow-[0_16px_40px_-24px_rgba(23,19,17,0.5)]">
          <div className="absolute inset-y-2 left-2 w-2 rounded-full bg-clay" />
          <div className="absolute top-1.5 right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-ink">
            <div className="grid grid-cols-2 gap-[2px]">
              <span className="h-1 w-1 rounded-full bg-ivory" />
              <span className="h-1 w-1 rounded-full bg-ivory" />
              <span className="h-1 w-1 rounded-full bg-ivory" />
              <span className="h-1 w-1 rounded-full bg-ivory" />
            </div>
          </div>
          <span className="mt-3 text-[2.4rem] font-semibold lowercase leading-none text-ink">j</span>
        </div>
        <div className="leading-none">
          <div className="font-sans text-sm font-semibold uppercase tracking-[0.28em] text-ink">Janjua</div>
          <div className="text-[10px] uppercase tracking-[0.24em] text-stone">Tailors and Suiting</div>
        </div>
      </Link>
    );
  }

  return (
    <Link to="/" className={className}>
      <img src={logoUrl} alt="Janjua Tailors and Suiting" className="h-auto w-[220px] max-w-full" />
    </Link>
  );
}
