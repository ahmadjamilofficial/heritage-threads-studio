import { Link } from "@tanstack/react-router";
const logoUrl = "/janjua%20tailors%20vc.JPG.jpeg";

interface BrandLogoProps {
  compact?: boolean;
  className?: string;
}

export function BrandLogo({ compact = false, className = "" }: BrandLogoProps) {
  if (compact) {
    return (
      <Link to="/" className={`inline-flex items-center ${className}`.trim()}>
        <img src={logoUrl} alt="Janjua Tailors and Suiting" className="h-auto w-[102px] max-w-full sm:w-[132px] lg:w-[144px]" />
      </Link>
    );
  }

  return (
    <Link to="/" className={className}>
      <img src={logoUrl} alt="Janjua Tailors and Suiting" className="h-auto w-[220px] max-w-full md:w-[252px]" />
    </Link>
  );
}
