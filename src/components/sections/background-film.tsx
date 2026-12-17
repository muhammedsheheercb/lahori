"use client";

import { getImageProps } from "next/image";
import { useEffect, useRef, useState } from "react";
import { type ImageName, imageProps } from "@/data/images";
import { usePrefersReducedMotion } from "@/hooks/use-media-query";

interface BackgroundFilmProps {
  src: string;
  /** Lighter encode for viewports up to 767px. */
  srcSmall?: string;
  /** Vertical cut for portrait screens. */
  srcPortrait?: string;
  poster: ImageName;
  posterPortrait?: ImageName;
  alt: string;
  imageClassName?: string;
  /** Start loading straight away instead of when the film gets close. */
  eager?: boolean;
}

interface NetworkInformation {
  saveData?: boolean;
  effectiveType?: string;
}

function isConstrainedConnection() {
  const { connection } = navigator as Navigator & {
    connection?: NetworkInformation;
  };
  return (
    connection?.saveData === true || /2g/.test(connection?.effectiveType ?? "")
  );
}

/** Poster image that fades into a muted looping film once it can play. */
export function BackgroundFilm({
  src,
  srcSmall = src,
  srcPortrait,
  poster,
  posterPortrait,
  alt,
  imageClassName = "",
  eager = false,
}: BackgroundFilmProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const reduced = usePrefersReducedMotion();
  const [source, setSource] = useState<string | null>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || reduced || isConstrainedConnection()) return;

    const load = () => {
      const portrait = window.matchMedia("(orientation: portrait)").matches;
      const small = window.matchMedia("(max-width: 767px)").matches;
      setSource(portrait && srcPortrait ? srcPortrait : small ? srcSmall : src);
    };
    if (eager) {
      const timer = window.setTimeout(load, 0);
      return () => window.clearTimeout(timer);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        load();
        observer.disconnect();
      },
      { rootMargin: "200% 0px" },
    );
    observer.observe(container);
    return () => observer.disconnect();
  }, [eager, reduced, src, srcPortrait, srcSmall]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !source) return;

    const start = () => {
      video.play().then(
        () => setPlaying(true),
        () => setPlaying(false),
      );
    };
    // Rejections here only mean the browser paused the film again; the poster
    // or last frame stays on screen.
    const resume = () => void video.play().catch(() => undefined);

    if (video.readyState >= HTMLMediaElement.HAVE_FUTURE_DATA) start();
    else video.addEventListener("canplay", start, { once: true });

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) resume();
        else video.pause();
      },
      { threshold: 0.01 },
    );
    observer.observe(video);

    const onVisibilityChange = () => {
      if (document.hidden) video.pause();
      else if (video.getBoundingClientRect().bottom > 0) resume();
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      video.removeEventListener("canplay", start);
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [source]);

  const mediaClassName = `absolute inset-0 size-full object-cover ${imageClassName}`;
  const { props: landscape } = getImageProps({
    ...imageProps(poster),
    alt,
    sizes: "100vw",
    loading: eager ? "eager" : "lazy",
    fetchPriority: eager ? "high" : "auto",
  });
  const portrait = posterPortrait
    ? getImageProps({ ...imageProps(posterPortrait), alt, sizes: "100vw" })
        .props
    : null;

  return (
    <div ref={containerRef} className="absolute inset-0 overflow-hidden">
      <picture>
        {portrait && (
          <source
            media="(orientation: portrait)"
            srcSet={portrait.srcSet}
            sizes={portrait.sizes}
            width={portrait.width}
            height={portrait.height}
          />
        )}
        <img {...landscape} alt={alt} className={mediaClassName} />
      </picture>

      {source && (
        <video
          ref={videoRef}
          src={source}
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden
          tabIndex={-1}
          className={`${mediaClassName} transition-opacity duration-[1200ms] ease-out`}
          style={{ opacity: playing ? 1 : 0 }}
        />
      )}
    </div>
  );
}
