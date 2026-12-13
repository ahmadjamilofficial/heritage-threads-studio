import { useEffect, useRef, useState } from "react";
import heroPoster from "@/assets/hero-sherwani.jpg";

/** Local hero loop — trimmed from https://www.youtube.com/watch?v=jMlhEAuP10Y (last 5s removed). */
export const HERO_VIDEO_SRC = "/videos/hero.mp4";

export function HeroVideoBackground() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const [videoEnabled, setVideoEnabled] = useState(false);

  // Keep the large background video off mobile, reduced-motion, and data-saver sessions.
  // On desktop, wait briefly so the page can render its critical content first.
  useEffect(() => {
    if (typeof window === "undefined") return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const smallScreen = window.matchMedia("(max-width: 767px)").matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (reducedMotion || smallScreen || saveData) return;
    const timer = window.setTimeout(() => setVideoEnabled(true), 1200);
    return () => window.clearTimeout(timer);
  }, []);

  // Initial autoplay — must be muted per browser policy
  useEffect(() => {
    const video = videoRef.current;
    if (!videoEnabled || !video) return;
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
  }, [videoEnabled]);

  // Keep button state in sync with the actual video element
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const sync = () => setMuted(video.muted);
    video.addEventListener("volumechange", sync);
    return () => video.removeEventListener("volumechange", sync);
  }, []);

  // Toggle sound — button click is a user gesture, so unmute + explicit play works
  const handleToggleSound = () => {
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !video.muted;
    video.muted = nextMuted;
    video.volume = 1;
    setMuted(nextMuted);
    // Only need to (re)start playback when unmuting
    if (!nextMuted && video.paused) {
      video.play().catch((err: unknown) => {
        // Only fall back to muted if the browser explicitly blocked unmuted playback
        if (err instanceof DOMException && err.name === "NotAllowedError") {
          video.muted = true;
          setMuted(true);
        }
      });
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
        src={videoEnabled ? HERO_VIDEO_SRC : undefined}
        poster={heroPoster}
        autoPlay={videoEnabled}
        loop
        playsInline
        preload="none"
        disablePictureInPicture
        controlsList="nodownload noplaybackrate noremoteplayback"
        aria-hidden="true"
      />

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
