"use client";

import { useEffect, useRef } from "react";
import {
  useMediaQuery,
  usePrefersReducedMotion,
} from "@/hooks/use-media-query";

const FOLLOW = 0.16;
const SCALE_FOLLOW = 0.14;
const LABEL_SCALE = 3.6;
const HOVER_SCALE = 2.2;
const INTERACTIVE = "[data-cursor], a, button, input, select, textarea";

/** Ember glow that trails the pointer and labels `[data-cursor]` elements. */
export function Cursor() {
  const reduced = usePrefersReducedMotion();
  const finePointer = useMediaQuery("(pointer: fine)");
  return finePointer && !reduced ? <EmberCursor /> : null;
}

function EmberCursor() {
  const glowRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const glow = glowRef.current;
    const dot = dotRef.current;
    const label = labelRef.current;
    if (!glow || !dot || !label) return;

    let pointerX = window.innerWidth / 2;
    let pointerY = window.innerHeight / 2;
    let x = pointerX;
    let y = pointerY;
    let scale = 1;
    let targetScale = 1;
    let visible = false;
    let frame = 0;

    const hide = () => {
      visible = false;
      glow.style.opacity = "0";
      dot.style.opacity = "0";
    };
    const isFrame = (event: PointerEvent) =>
      event.target instanceof HTMLIFrameElement;

    const onMove = (event: PointerEvent) => {
      if (isFrame(event)) {
        hide();
        return;
      }
      pointerX = event.clientX;
      pointerY = event.clientY;
      if (!visible) {
        visible = true;
        glow.style.opacity = "1";
        dot.style.opacity = "1";
        x = pointerX;
        y = pointerY;
      }

      const target =
        event.target instanceof Element
          ? event.target.closest<HTMLElement>(INTERACTIVE)
          : null;
      const text = target?.dataset.cursor;
      if (target) {
        targetScale = text ? LABEL_SCALE : HOVER_SCALE;
        label.textContent = text ?? "";
      } else {
        targetScale = 1;
      }
      label.style.opacity = text ? "1" : "0";
    };
    const onOver = (event: PointerEvent) => {
      if (isFrame(event)) hide();
    };
    const onDown = () => {
      targetScale = Math.max(1.4, targetScale * 0.7);
    };
    const onUp = () => {
      targetScale /= 0.7;
    };

    const tick = () => {
      x += (pointerX - x) * FOLLOW;
      y += (pointerY - y) * FOLLOW;
      scale += (targetScale - scale) * SCALE_FOLLOW;
      glow.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) scale(${scale})`;
      dot.style.transform = `translate3d(${pointerX}px, ${pointerY}px, 0) translate(-50%, -50%)`;
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    const passive = { passive: true };
    window.addEventListener("pointermove", onMove, passive);
    window.addEventListener("pointerover", onOver, passive);
    window.addEventListener("pointerdown", onDown, passive);
    window.addEventListener("pointerup", onUp, passive);
    document.addEventListener("pointerleave", hide);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerover", onOver);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.removeEventListener("pointerleave", hide);
    };
  }, []);

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-80 hidden lg:block"
    >
      <div
        ref={glowRef}
        className="absolute top-0 left-0 size-10 rounded-full opacity-0 blur-[2px] transition-opacity duration-300 will-change-transform"
        style={{
          background:
            "radial-gradient(circle, rgba(255,106,31,0.55) 0%, rgba(224,27,36,0.28) 45%, transparent 70%)",
        }}
      >
        <span
          ref={labelRef}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[3.1px] font-semibold tracking-[0.18em] whitespace-nowrap text-cream uppercase opacity-0 transition-opacity duration-200"
        />
      </div>
      <div
        ref={dotRef}
        className="absolute top-0 left-0 size-1.5 rounded-full bg-cream opacity-0 mix-blend-difference transition-opacity duration-300 will-change-transform"
      />
    </div>
  );
}
