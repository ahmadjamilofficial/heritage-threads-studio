import { useEffect, useRef, useState } from "react";

/** Local hero loop — trimmed from https://www.youtube.com/watch?v=jMlhEAuP10Y (last 5s removed). */
export const HERO_VIDEO_SRC = "/videos/hero.mp4";

export function HeroVideoBackground() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);

  // Initial autoplay — must be muted per browser policy
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    video.volume = 1;
    video.playsInline = true;
    video.setAttribute("playsinline", "");
    video.setAttribute("webkit-playsinline", "");
    const kick = () => { void video.play().catch(() => {}); };
    kick();
    video.addEventListener("loadeddata", kick);
    video.addEventListener("canplay", kick);
    return () => {
      video.removeEventListener("loadeddata", kick);
      video.removeEventListener("canplay", kick);
    };
  }, []);

  // Toggle sound — button click is a user gesture, so unmute + explicit play works
  const handleToggleSound = async () => {
    const video = videoRef.current;
    if (!video) return;
    const next = !muted;
    setMuted(next);
    video.muted = next;
    video.volume = 1;
    try {
      // Re-invoke play() so browsers reliably resume audio after unmute
      await video.play();
    } catch {
      // If browser blocks unmuted playback, fall back to muted
      video.muted = true;
      setMuted(true);
    }
  };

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
        loop
        playsInline
        preload="auto"
        disablePictureInPicture
        controlsList="nodownload noplaybackrate noremoteplayback"
        aria-hidden="true"
      />
      <div className="hero-video-chrome-mask" />

      <button
        type="button"
        onClick={handleToggleSound}
        className="hero-sound-toggle"
        aria-label={muted ? "Unmute video" : "Mute video"}
        aria-pressed={!muted}
        title={muted ? "Unmute" : "Mute"}
      >
        {muted ? (
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
            <line x1="23" y1="9" x2="17" y2="15" />
            <line x1="17" y1="9" x2="23" y2="15" />
          </svg>
        ) : (
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
            <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
            <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
          </svg>
        )}
      </button>
    </div>
  );
}
