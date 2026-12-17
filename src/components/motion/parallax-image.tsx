"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";
import { type ImageName, imageProps } from "@/data/images";
import { useIsDesktop, usePrefersReducedMotion } from "@/hooks/use-media-query";
import { cn } from "@/lib/utils";

const MotionImage = motion.create(Image);

interface ParallaxImageProps {
  name: ImageName;
  alt: string;
  sizes: string;
  distance: number;
  scaleFrom?: number;
  className?: string;
  imageClassName?: string;
}

/** Cover image that slides and breathes inside its frame (desktop only). */
export function ParallaxImage({
  name,
  alt,
  sizes,
  distance,
  scaleFrom = 1.18,
  className,
  imageClassName,
}: ParallaxImageProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const active = useIsDesktop() && !reduced;
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [distance, -distance]);
  const scale = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [scaleFrom, 1.04, scaleFrom],
  );

  return (
    <div ref={ref} className={cn("relative overflow-hidden", className)}>
      <MotionImage
        src={imageProps(name).src}
        alt={alt}
        fill
        sizes={sizes}
        style={active ? { y, scale } : undefined}
        className={cn(
          "object-cover",
          active && "will-change-transform",
          imageClassName,
        )}
      />
    </div>
  );
}
