import { Link } from "@tanstack/react-router";
import logoFallback from "@/assets/brand/janjua-logo.svg";
const logoUrl = "/janjua%20tailors%20vc.JPG.jpeg";

interface BrandLogoProps {
  compact?: boolean;
  className?: string;
}

export function BrandLogo({ compact = false, className = "" }: BrandLogoProps) {
  if (compact) {
    return (
      <Link to="/" className={`inline-flex items-center ${className}`.trim()}>
        <img src={logoUrl} alt="Janjua Tailors and Suiting" onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = logoFallback; }} className="h-auto w-[72px] max-w-full sm:w-[88px] lg:w-[96px]" />
      </Link>
    );
  }

  return (
    <Link to="/" className={className}>
      <img src={logoUrl} alt="Janjua Tailors and Suiting" onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = logoFallback; }} className="h-auto w-[220px] max-w-full md:w-[252px]" />
    </Link>
  );
}
