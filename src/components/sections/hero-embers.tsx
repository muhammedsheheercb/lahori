"use client";

import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "@/hooks/use-media-query";
import { FRAGMENT_SHADER, VERTEX_SHADER } from "./embers-shader";

const MAX_DPR = 1.75;
const SLOW_FRAME_MS = 42;
const SLOW_FRAME_LIMIT = 90;

function canRenderEmbers() {
  const cores = navigator.hardwareConcurrency;
  return (
    window.matchMedia("(min-width: 768px)").matches && !(cores && cores <= 4)
  );
}

async function startEmbers(container: HTMLElement, onSlow: () => void) {
  const { Mesh, Program, Renderer, Triangle } = await import("ogl");

  const renderer = new Renderer({
    alpha: true,
    antialias: false,
    dpr: Math.min(MAX_DPR, window.devicePixelRatio || 1),
    powerPreference: "high-performance",
  });
  const { gl } = renderer;
  gl.clearColor(0, 0, 0, 0);
  gl.canvas.style.cssText = "width:100%;height:100%;display:block;";
  container.appendChild(gl.canvas);

  const uniforms = {
    uResolution: { value: [1, 1] },
    uMouse: { value: [0.5, 0.5] },
    uTime: { value: 0 },
    uIntensity: { value: 0 },
    uScroll: { value: 0 },
  };
  const program = new Program(gl, {
    vertex: VERTEX_SHADER,
    fragment: FRAGMENT_SHADER,
    transparent: true,
    depthTest: false,
    uniforms,
  });
  program.setBlendFunc(gl.ONE, gl.ONE);
  const mesh = new Mesh(gl, { geometry: new Triangle(gl), program });

  const resize = () => {
    const { width, height } = container.getBoundingClientRect();
    renderer.setSize(width, height);
    uniforms.uResolution.value = [width * renderer.dpr, height * renderer.dpr];
  };
  resize();
  const observer = new ResizeObserver(resize);
  observer.observe(container);

  let mouseX = 0.5;
  let mouseY = 0.5;
  let targetX = 0.5;
  let targetY = 0.5;
  const onPointerMove = (event: PointerEvent) => {
    const rect = container.getBoundingClientRect();
    targetX = (event.clientX - rect.left) / rect.width;
    targetY = 1 - (event.clientY - rect.top) / rect.height;
  };
  window.addEventListener("pointermove", onPointerMove, { passive: true });

  let frame = 0;
  let intensity = 0;
  let slowFrames = 0;
  let previous = performance.now();
  const tick = (now: number) => {
    const delta = now - previous;
    previous = now;
    if (document.visibilityState === "visible") {
      slowFrames =
        delta > SLOW_FRAME_MS ? slowFrames + 1 : Math.max(0, slowFrames - 2);
      if (slowFrames > SLOW_FRAME_LIMIT) {
        onSlow();
        return;
      }
    } else {
      slowFrames = 0;
    }

    mouseX += (targetX - mouseX) * 0.06;
    mouseY += (targetY - mouseY) * 0.06;
    intensity += (1 - intensity) * 0.02;
    uniforms.uTime.value = now * 0.001;
    uniforms.uMouse.value = [mouseX, mouseY];
    uniforms.uIntensity.value = intensity;

    const rect = container.getBoundingClientRect();
    uniforms.uScroll.value = Math.min(
      1,
      Math.max(0, -rect.top / Math.max(1, rect.height)),
    );
    if (rect.bottom > 0) renderer.render({ scene: mesh });
    frame = requestAnimationFrame(tick);
  };
  frame = requestAnimationFrame(tick);

  return () => {
    cancelAnimationFrame(frame);
    observer.disconnect();
    window.removeEventListener("pointermove", onPointerMove);
    gl.canvas.remove();
    gl.getExtension("WEBGL_lose_context")?.loseContext();
  };
}

/** WebGL sparks over the hero film; skipped on small or low-power devices. */
export function HeroEmbers() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const container = ref.current;
    if (!container || reduced || !canRenderEmbers()) return;

    let cancelled = false;
    let stop: (() => void) | undefined;
    startEmbers(container, () => setVisible(false))
      .then((cleanup) => {
        if (cancelled) {
          cleanup();
          return;
        }
        stop = cleanup;
        setVisible(true);
      })
      // Purely decorative: without WebGL the film simply plays on its own.
      .catch(() => setVisible(false));

    return () => {
      cancelled = true;
      stop?.();
    };
  }, [reduced]);

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none absolute inset-0 transition-opacity duration-1000"
      style={{ opacity: visible ? 1 : 0 }}
    />
  );
}
