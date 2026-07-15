"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const TOTAL_FRAMES = 271;
const PAD = (n: number) => String(n).padStart(3, "0");

export default function Hero() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const frameDisplayRef = useRef<HTMLDivElement>(null);

  const imagesRef = useRef<HTMLImageElement[]>([]);
  const loadedRef = useRef<Set<number>>(new Set());
  const currentFrame = useRef(0);
  const targetFrame = useRef(0);
  const animFrame = useRef<number>(0);
  const mouseRef = useRef({ x: 0, y: 0 });
  const parallaxRef = useRef({ x: 0, y: 0 });
  const progressRef = useRef(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let loaded = 0;
    for (let i = 0; i < TOTAL_FRAMES; i++) {
      const img = new Image();
      img.src = `/frames/ezgif-frame-${PAD(i + 1)}.png`;
      img.onload = () => {
        loaded++;
        loadedRef.current.add(i);
        if (loaded >= 50 && !ready) setReady(true);
      };
      img.onerror = () => {
        loaded++;
        if (loaded >= 50 && !ready) setReady(true);
      };
      imagesRef.current[i] = img;
    }
  }, [ready]);

  useEffect(() => {
    if (!ready) return;

    const canvas = canvasRef.current;
    const wrapper = wrapperRef.current;
    const container = containerRef.current;
    if (!canvas || !wrapper || !container) return;

    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    let w = 0;
    let h = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const st = ScrollTrigger.create({
      trigger: wrapper,
      start: "top top",
      end: "bottom bottom",
      pin: container,
      scrub: 0.5,
      onUpdate: (self) => {
        progressRef.current = self.progress;
        targetFrame.current = self.progress * (TOTAL_FRAMES - 1);
      },
    });

    const onMouse = (e: MouseEvent) => {
      mouseRef.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseRef.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("mousemove", onMouse);

    let titleOpacity = 1;

    const draw = () => {
      const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
      parallaxRef.current.x = lerp(parallaxRef.current.x, mouseRef.current.x * 8, 0.06);
      parallaxRef.current.y = lerp(parallaxRef.current.y, mouseRef.current.y * 5, 0.06);

      const diff = targetFrame.current - currentFrame.current;
      if (Math.abs(diff) > 0.3) {
        currentFrame.current += diff * 0.15;
      } else {
        currentFrame.current = targetFrame.current;
      }

      const idx = Math.round(((currentFrame.current % TOTAL_FRAMES) + TOTAL_FRAMES) % TOTAL_FRAMES);
      const img = imagesRef.current[idx];

      // Background
      ctx.fillStyle = "#050505";
      ctx.fillRect(0, 0, w, h);

      // Subtle ambient glow
      const ambientGrad = ctx.createRadialGradient(
        w * 0.5, h * 0.4, 0,
        w * 0.5, h * 0.4, w * 0.45
      );
      ambientGrad.addColorStop(0, "rgba(212, 168, 83, 0.025)");
      ambientGrad.addColorStop(1, "transparent");
      ctx.fillStyle = ambientGrad;
      ctx.fillRect(0, 0, w, h);

      if (img && loadedRef.current.has(idx)) {
        const px = parallaxRef.current.x;
        const py = parallaxRef.current.y;

        const imgAspect = img.naturalWidth / img.naturalHeight;
        const canvasAspect = w / h;

        let drawW: number, drawH: number;
        if (canvasAspect > imgAspect) {
          drawW = w * 0.82;
          drawH = drawW / imgAspect;
        } else {
          drawH = h * 0.78;
          drawW = drawH * imgAspect;
        }

        const x = (w - drawW) / 2 + px;
        const y = (h - drawH) / 2 + py;

        // Shadow on floor
        ctx.save();
        ctx.fillStyle = "rgba(0,0,0,0.3)";
        ctx.beginPath();
        ctx.ellipse(w / 2, y + drawH + 8, drawW * 0.35, 12, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // Bike with subtle glow
        ctx.save();
        ctx.shadowColor = "rgba(212, 168, 83, 0.07)";
        ctx.shadowBlur = 80;
        ctx.shadowOffsetY = 20;
        ctx.drawImage(img, x, y, drawW, drawH);
        ctx.restore();

        // Reflection below bike
        ctx.save();
        ctx.globalAlpha = 0.04;
        ctx.translate(0, 2 * (y + drawH));
        ctx.scale(1, -1);
        ctx.drawImage(img, x, y, drawW, drawH);
        ctx.restore();

        // Warm floor glow
        const floorGlow = ctx.createRadialGradient(
          w / 2, y + drawH + 5, 0,
          w / 2, y + drawH + 5, drawW * 0.4
        );
        floorGlow.addColorStop(0, "rgba(212, 168, 83, 0.04)");
        floorGlow.addColorStop(1, "transparent");
        ctx.fillStyle = floorGlow;
        ctx.fillRect(0, y + drawH - 20, w, 60);
      }

      // Vignette
      const vignette = ctx.createRadialGradient(
        w / 2, h / 2, w * 0.18,
        w / 2, h / 2, w * 0.72
      );
      vignette.addColorStop(0, "transparent");
      vignette.addColorStop(1, "rgba(0,0,0,0.55)");
      ctx.fillStyle = vignette;
      ctx.fillRect(0, 0, w, h);

      // Title fade: start fading when user begins scrolling
      const scrollProgress = progressRef.current;
      if (scrollProgress > 0.02) {
        titleOpacity = Math.max(0, 1 - scrollProgress * 8);
      } else {
        titleOpacity = 1;
      }
      const titleEl = document.getElementById("hero-title-overlay");
      if (titleEl) {
        titleEl.style.opacity = String(titleOpacity);
      }

      // Frame counter
      if (frameDisplayRef.current) {
        frameDisplayRef.current.textContent = String(idx + 1).padStart(3, "0");
      }

      animFrame.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouse);
      cancelAnimationFrame(animFrame.current);
      st.kill();
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, [ready]);

  if (!ready) return null;

  return (
    <section ref={wrapperRef} id="hero" className="relative" style={{ height: "500vh" }}>
      <div
        ref={containerRef}
        className="top-0 left-0 w-full h-screen overflow-hidden"
        style={{ position: "relative" }}
      >
        <canvas ref={canvasRef} className="absolute inset-0" />

        <div
          id="hero-title-overlay"
          className="absolute inset-0 flex flex-col items-center justify-end pointer-events-none z-10 transition-opacity"
        >
          <div className="text-center mb-10 md:mb-20 px-4">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-extralight tracking-[0.15em] mb-3 animate-[fadeInUp_1s_ease_0.3s_forwards] opacity-0">
              <span className="text-gradient-subtle">EVERY ANGLE.</span>
            </h1>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-extralight tracking-[0.15em] mb-6 animate-[fadeInUp_1s_ease_0.5s_forwards] opacity-0">
              <span className="text-gradient">EVERY DETAIL.</span>
            </h1>
            <p className="text-sm md:text-base tracking-[0.4em] uppercase text-[#666] animate-[fadeInUp_1s_ease_0.7s_forwards] opacity-0">
              Scroll to explore 360°
            </p>
          </div>

          <div className="mb-10 md:mb-16 animate-[fadeInUp_1s_ease_0.9s_forwards] opacity-0">
            <div className="scroll-indicator">
              <div className="w-[1px] h-12 bg-gradient-to-b from-transparent via-[#d4a853] to-transparent" />
            </div>
          </div>
        </div>

        <div className="absolute top-24 left-6 md:left-12 z-10 pointer-events-none">
          <div className="text-[10px] tracking-[0.3em] uppercase text-[#444] mb-1">Frame</div>
          <div
            ref={frameDisplayRef}
            className="text-lg font-light text-[#d4a853] tabular-nums"
          >
            001
          </div>
        </div>

        <div className="absolute bottom-6 right-6 md:right-12 z-10 pointer-events-none">
          <div className="text-[10px] tracking-[0.3em] uppercase text-[#444]">
            Scroll Down ↓
          </div>
        </div>
      </div>
    </section>
  );
}
