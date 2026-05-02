import { Link } from "@tanstack/react-router";
import logoUrl from "@/assets/brand/janjua-logo.svg";

interface BrandLogoProps {
  compact?: boolean;
  className?: string;
}

export function BrandLogo({ compact = false, className = "" }: BrandLogoProps) {
  if (compact) {
    return (
      <Link to="/" className={`inline-flex items-center ${className}`.trim()}>
        <img src={logoUrl} alt="Janjua Tailors and Suiting" className="h-auto w-[180px] max-w-full" />
      </Link>
    );
  }

  return (
    <Link to="/" className={className}>
      <img src={logoUrl} alt="Janjua Tailors and Suiting" className="h-auto w-[220px] max-w-full" />
    </Link>
  );
}
