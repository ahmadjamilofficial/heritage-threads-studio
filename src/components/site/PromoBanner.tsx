import { img } from "@/lib/img";
import bannerFallback from "@/assets/heritage-craft.jpg";
type PromoBannerProps = {
  href: string;
  image: string;
  imageAlt: string;
  title: string;
  eyebrow?: string;
  cta?: string;
  size?: "duo" | "half";
};

export function PromoBanner({
  href,
  image,
  imageAlt,
  title,
  eyebrow,
  cta = "Shop Now",
  size = "half",
}: PromoBannerProps) {
  const heightClass = size === "duo" ? "promo-banner-duo" : "promo-banner-half";

  return (
    <a href={href} className={`group relative block w-full overflow-hidden ${heightClass}`}>
      <img
        src={img(image, 1400)}
        alt={imageAlt}
        onError={(event) => {
          event.currentTarget.onerror = null;
          event.currentTarget.src = bannerFallback;
        }}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover brightness-[0.88] transition duration-500 group-hover:scale-[1.03] group-hover:brightness-100"
      />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.15)_0%,rgba(0,0,0,0.65)_100%)]" />
      <div className="absolute inset-0 flex flex-col justify-end p-4 text-white md:p-8">
        {eyebrow ? (
          <span className="mb-2 inline-block w-fit bg-brand px-2 py-[3px] text-[8px] font-medium uppercase tracking-[0.2em] text-white">
            {eyebrow}
          </span>
        ) : null}
        <h3 className={`font-medium leading-tight text-white ${size === "duo" ? "text-[22px] md:text-[28px]" : "text-[18px] md:text-[20px]"}`}>
          {title}
        </h3>
        <span className="mt-3 inline-block w-fit text-[10px] font-normal uppercase tracking-[0.2em] text-white underline underline-offset-4">
          {cta}
        </span>
      </div>
    </a>
  );
}
