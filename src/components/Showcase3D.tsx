"use client";

import { useRef, useState, useCallback, useEffect } from "react";
import { motion, useInView } from "framer-motion";

const TOTAL_FRAMES = 271;
const PAD = (n: number) => String(n).padStart(3, "0");

export default function Showcase3D() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const imagesRef = useRef<HTMLImageElement[]>([]);
  const loadedRef = useRef<Set<number>>(new Set());
  const frameRef = useRef(0);
  const targetFrameRef = useRef(0);
  const isDragging = useRef(false);
  const lastX = useRef(0);
  const animRef = useRef<number>(0);

  const [lightMode, setLightMode] = useState<"studio" | "road">("studio");
  const [zoom, setZoom] = useState(1);
  const [timeOfDay, setTimeOfDay] = useState<"day" | "night">("night");

  useEffect(() => {
    let loaded = 0;
    for (let i = 0; i < TOTAL_FRAMES; i++) {
      const img = new Image();
      img.src = `/frames/ezgif-frame-${PAD(i + 1)}.png`;
      img.onload = () => {
        loaded++;
        loadedRef.current.add(i);
      };
      img.onerror = () => { loaded++; };
      imagesRef.current[i] = img;
    }
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    let w = 0;
    let h = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.parentElement!.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.scale(dpr, dpr);
    };
    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      const diff = targetFrameRef.current - frameRef.current;
      if (Math.abs(diff) > 0.3) {
        frameRef.current += diff * 0.15;
      } else {
        frameRef.current = targetFrameRef.current;
      }

      const idx = Math.round(((frameRef.current % TOTAL_FRAMES) + TOTAL_FRAMES) % TOTAL_FRAMES);
      const img = imagesRef.current[idx];

      const bgTop = timeOfDay === "night" ? "#030303" : "#1a1a1a";
      const bgBot = timeOfDay === "night" ? "#080808" : "#222222";
      const grad = ctx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, bgTop);
      grad.addColorStop(1, bgBot);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      if (lightMode === "studio") {
        const spotGrad = ctx.createRadialGradient(w / 2, h * 0.3, 0, w / 2, h * 0.3, w * 0.5);
        spotGrad.addColorStop(0, timeOfDay === "night" ? "rgba(212,168,83,0.06)" : "rgba(255,255,255,0.04)");
        spotGrad.addColorStop(1, "transparent");
        ctx.fillStyle = spotGrad;
        ctx.fillRect(0, 0, w, h);
      }

      if (img && loadedRef.current.has(idx)) {
        const imgAspect = img.naturalWidth / img.naturalHeight;
        const canvasAspect = w / h;
        let drawW: number, drawH: number;
        if (canvasAspect > imgAspect) {
          drawW = w * 0.8 * zoom;
          drawH = drawW / imgAspect;
        } else {
          drawH = h * 0.75 * zoom;
          drawW = drawH * imgAspect;
        }
        const x = (w - drawW) / 2;
        const y = (h - drawH) / 2;

        ctx.save();
        if (lightMode === "studio") {
          ctx.shadowColor = timeOfDay === "night" ? "rgba(212,168,83,0.1)" : "rgba(255,255,255,0.05)";
          ctx.shadowBlur = 60;
        }
        ctx.drawImage(img, x, y, drawW, drawH);
        ctx.restore();

        const reflectGrad = ctx.createLinearGradient(0, y + drawH * 0.85, 0, y + drawH + 40);
        reflectGrad.addColorStop(0, "transparent");
        reflectGrad.addColorStop(1, timeOfDay === "night" ? "rgba(212,168,83,0.02)" : "rgba(255,255,255,0.02)");
        ctx.fillStyle = reflectGrad;
        ctx.fillRect(x, y + drawH * 0.85, drawW, 40);
      }

      const vignette = ctx.createRadialGradient(w / 2, h / 2, w * 0.25, w / 2, h / 2, w * 0.7);
      vignette.addColorStop(0, "transparent");
      vignette.addColorStop(1, "rgba(0,0,0,0.4)");
      ctx.fillStyle = vignette;
      ctx.fillRect(0, 0, w, h);

      animRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animRef.current);
    };
  }, [lightMode, timeOfDay, zoom]);

  const onPointerDown = (e: React.PointerEvent) => {
    isDragging.current = true;
    lastX.current = e.clientX;
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!isDragging.current) return;
    const dx = e.clientX - lastX.current;
    targetFrameRef.current += dx * 0.3;
    lastX.current = e.clientX;
  };

  const onPointerUp = () => {
    isDragging.current = false;
  };

  return (
    <section ref={sectionRef} id="showcase" className="relative min-h-screen py-32 px-6">
      <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-[#070707] to-[#050505]" />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 1 }}
        className="relative z-10 text-center mb-12"
      >
        <div className="text-xs tracking-[0.5em] uppercase text-[#d4a853] mb-4">Interactive</div>
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-extralight tracking-[0.1em]">
          <span className="text-gradient-subtle">EXPLORE</span>
        </h2>
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-extralight tracking-[0.1em] mt-1">
          <span className="text-gradient">EVERY ANGLE</span>
        </h2>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={isInView ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="relative z-10 max-w-6xl mx-auto"
      >
        <div className="glass-card-strong rounded-2xl overflow-hidden">
          <div
            className="relative w-full aspect-video cursor-grab active:cursor-grabbing"
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
          >
            <canvas ref={canvasRef} className="w-full h-full" />
          </div>

          <div className="p-6 border-t border-white/5 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setLightMode("studio")}
                className={`px-4 py-2 rounded-full text-xs tracking-[0.15em] uppercase transition-all duration-300 ${
                  lightMode === "studio"
                    ? "bg-[#d4a853] text-black"
                    : "bg-white/5 text-[#888] hover:bg-white/10"
                }`}
              >
                Studio
              </button>
              <button
                onClick={() => setLightMode("road")}
                className={`px-4 py-2 rounded-full text-xs tracking-[0.15em] uppercase transition-all duration-300 ${
                  lightMode === "road"
                    ? "bg-[#d4a853] text-black"
                    : "bg-white/5 text-[#888] hover:bg-white/10"
                }`}
              >
                Road
              </button>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => setTimeOfDay("day")}
                className={`px-4 py-2 rounded-full text-xs tracking-[0.15em] uppercase transition-all duration-300 ${
                  timeOfDay === "day"
                    ? "bg-[#d4a853] text-black"
                    : "bg-white/5 text-[#888] hover:bg-white/10"
                }`}
              >
                Day
              </button>
              <button
                onClick={() => setTimeOfDay("night")}
                className={`px-4 py-2 rounded-full text-xs tracking-[0.15em] uppercase transition-all duration-300 ${
                  timeOfDay === "night"
                    ? "bg-[#d4a853] text-black"
                    : "bg-white/5 text-[#888] hover:bg-white/10"
                }`}
              >
                Night
              </button>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => setZoom((z) => Math.max(0.6, z - 0.15))}
                className="w-9 h-9 rounded-full bg-white/5 text-[#888] hover:bg-white/10 flex items-center justify-center text-lg transition-all"
              >
                −
              </button>
              <span className="text-xs text-[#666] tabular-nums w-12 text-center">
                {Math.round(zoom * 100)}%
              </span>
              <button
                onClick={() => setZoom((z) => Math.min(2, z + 0.15))}
                className="w-9 h-9 rounded-full bg-white/5 text-[#888] hover:bg-white/10 flex items-center justify-center text-lg transition-all"
              >
                +
              </button>
            </div>

            <div className="text-xs text-[#555] tracking-wider hidden md:block">
              Drag to rotate • Click controls to explore
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
