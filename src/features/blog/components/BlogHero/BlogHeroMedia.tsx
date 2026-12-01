"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore, type RefObject } from "react";
import { useThemeStore } from "@/stores/useThemeStore";
import styles from "./BlogHero.module.css";

const MOTION_QUERY = "(min-width: 768px) and (prefers-reduced-motion: no-preference)";
const DATA_QUERY = "(prefers-reduced-data: reduce)";
const SCENES = {
  light: {
    clip: "/blog/hero/blog-hero-v5.mp4",
    poster: "/blog/hero/blog-hero-poster-v5.webp",
    posterClass: styles.posterDay,
  },
  dark: {
    clip: "/blog/hero/blog-hero-night.mp4",
    poster: "/blog/hero/blog-hero-poster-night.webp",
    posterClass: styles.posterNight,
  },
} as const;

const THEMES = ["light", "dark"] as const;

function connection() {
  return (navigator as Navigator & { connection?: EventTarget & { saveData?: boolean } })
    .connection;
}

function canAnimate() {
  return (
    matchMedia(MOTION_QUERY).matches && !matchMedia(DATA_QUERY).matches && !connection()?.saveData
  );
}

function subscribe(listener: () => void) {
  const sources = [matchMedia(MOTION_QUERY), matchMedia(DATA_QUERY), connection()];
  sources.forEach((source) => source?.addEventListener("change", listener));
  return () => sources.forEach((source) => source?.removeEventListener("change", listener));
}

function playClip(video: HTMLVideoElement, clip: string) {
  if (!video.hasAttribute("src")) video.src = clip;
  return video.play();
}

function Player({ clip, userPausedRef }: { clip: string; userPausedRef: RefObject<boolean> }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const [control, setControl] = useState<"play" | "pause" | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video || failed) return;
    let visible = false;
    let active = true;
    function sync() {
      if (!video) return;
      if (!visible || document.hidden) {
        video.pause();
        return;
      }
      if (userPausedRef.current) {
        setControl("play");
        return;
      }
      void playClip(video, clip).catch((error: DOMException) => {
        if (active && error.name === "NotAllowedError") setControl("play");
      });
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? false;
      sync();
    });
    observer.observe(video);
    document.addEventListener("visibilitychange", sync);
    return () => {
      active = false;
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      video.pause();
    };
  }, [clip, failed, userPausedRef]);

  function toggle() {
    const video = ref.current;
    if (!video) return;
    userPausedRef.current = !video.paused;
    if (userPausedRef.current) video.pause();
    else void playClip(video, clip).catch(() => setControl("play"));
  }

  if (failed) return null;
  return (
    <>
      <video
        ref={ref}
        className={styles.video}
        data-started={started}
        aria-hidden="true"
        muted
        playsInline
        loop
        preload="none"
        onPlaying={() => {
          setStarted(true);
          setControl("pause");
        }}
        onPause={() => setControl("play")}
        onError={() => setFailed(true)}
      />
      {control && (
        <button
          type="button"
          className={styles.control}
          onClick={toggle}
          aria-label={control === "pause" ? "Pausar animación" : "Reproducir animación"}
        >
          <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
            <path d={control === "pause" ? "M6 4h4v16H6zm8 0h4v16h-4z" : "M7 4v16l13-8z"} />
          </svg>
        </button>
      )}
    </>
  );
}

export function BlogHeroMedia() {
  const theme = useThemeStore((state) => (state.theme === "dark" ? "dark" : "light"));
  const allowed = useSyncExternalStore(subscribe, canAnimate, () => false);
  const [readyPosters, setReadyPosters] = useState({ light: false, dark: false });
  const userPausedRef = useRef(false);
  return (
    <div className={styles.scene}>
      {THEMES.map((mode) => {
        const scene = SCENES[mode];
        const finishPoster = () => setReadyPosters((ready) => ({ ...ready, [mode]: true }));
        return (
          <Image
            key={mode}
            className={scene.posterClass}
            src={scene.poster}
            alt=""
            fill
            unoptimized
            loading="lazy"
            fetchPriority="high"
            onLoad={finishPoster}
            onError={finishPoster}
          />
        );
      })}
      {allowed && readyPosters[theme] && (
        <Player key={theme} clip={SCENES[theme].clip} userPausedRef={userPausedRef} />
      )}
    </div>
  );
}
