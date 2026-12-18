import { img } from "@/lib/img";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import imageFallback from "@/assets/hero-sherwani.jpg";

/** Liquid-glass magnifier lens — appears on hover, follows cursor */
export function ImageZoom({ src, alt }: { src: string; alt: string }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const [imageSrc, setImageSrc] = useState(img(src, 1400, 76));

  useEffect(() => {
    setImageSrc(img(src, 1400, 76));
  }, [src]);
  const ZOOM = 2.4;
  const LENS = 180;

  function onMove(e: MouseEvent<HTMLDivElement>) {
    const el = wrapRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setSize({ w: rect.width, h: rect.height });
    setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  }

  return (
    <div
      ref={wrapRef}
      onMouseMove={onMove}
      onMouseLeave={() => setPos(null)}
      className="relative overflow-hidden bg-[#f2f0ee] cursor-zoom-in"
    >
      <img src={imageSrc} onError={() => setImageSrc(imageFallback)} decoding="async" loading="eager" fetchPriority="high" alt={alt} className="aspect-[3/4] w-full object-cover" />
      {pos ? (
        <div
          aria-hidden
          className="pointer-events-none absolute rounded-full border border-white/40 shadow-[0_8px_30px_rgba(0,0,0,0.25)] backdrop-blur-[2px]"
          style={{
            width: LENS,
            height: LENS,
            left: pos.x - LENS / 2,
            top: pos.y - LENS / 2,
            backgroundImage: `url(${imageSrc})`,
            backgroundRepeat: "no-repeat",
            backgroundSize: `${size.w * ZOOM}px ${size.h * ZOOM}px`,
            backgroundPosition: `-${pos.x * ZOOM - LENS / 2}px -${pos.y * ZOOM - LENS / 2}px`,
            boxShadow:
              "inset 0 0 0 1px rgba(255,255,255,0.5), inset 0 0 20px rgba(255,255,255,0.25), 0 12px 40px rgba(0,0,0,0.35)",
          }}
        />
      ) : null}
    </div>
  );
}
