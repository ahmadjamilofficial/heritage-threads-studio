import { useEffect, useRef } from "react";
/** Local hero loop — trimmed from https://www.youtube.com/watch?v=jMlhEAuP10Y (last 5s removed). */
export const HERO_VIDEO_SRC = "/videos/hero.mp4";

export function HeroVideoBackground() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  // Start the actual hero video on desktop and mobile. Muted inline playback is
  // required for reliable autoplay in modern browsers, especially on phones.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    video.volume = 1;
    video.playsInline = true;
    video.setAttribute("playsinline", "");
    video.setAttribute("webkit-playsinline", "");

    const attemptPlayback = () => {
      if (document.visibilityState === "hidden") return;
      void video.play().catch(() => {
        // Browsers may defer autoplay until their next media-ready event or
        // until the visitor interacts with the page.
      });
    };
    attemptPlayback();
    video.addEventListener("loadeddata", attemptPlayback);
    video.addEventListener("canplay", attemptPlayback);
    document.addEventListener("visibilitychange", attemptPlayback);
    return () => {
      video.removeEventListener("loadeddata", attemptPlayback);
      video.removeEventListener("canplay", attemptPlayback);
      document.removeEventListener("visibilitychange", attemptPlayback);
    };
  }, []);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap || typeof window === "undefined") return;

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const updateParallax = () => {
      frame = 0;
      if (mediaQuery.matches) {
        wrap.style.setProperty("--hero-parallax-offset", "0px");
        return;
      }
      const rect = wrap.getBoundingClientRect();
      const viewportHeight = window.innerHeight || 1;
      const progress = (viewportHeight - rect.top) / (viewportHeight + rect.height);
      const clamped = Math.max(0, Math.min(1, progress));
      const offset = (clamped - 0.5) * 72;
      wrap.style.setProperty("--hero-parallax-offset", `${offset.toFixed(2)}px`);
    };

    const requestUpdate = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(updateParallax);
    };

    updateParallax();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
    };
  }, []);

  return (
    <div ref={wrapRef} className="hero-video-wrap">
      <video
        ref={videoRef}
        className="hero-video-media"
        src={HERO_VIDEO_SRC}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        disablePictureInPicture
        controlsList="nodownload noplaybackrate noremoteplayback"
        aria-hidden="true"
      />

    </div>
  );
}
