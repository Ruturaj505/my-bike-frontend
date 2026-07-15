"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";

const GALLERY_FRAMES = [1, 34, 68, 101, 135, 169, 203, 237, 271];
const PAD = (n: number) => String(n).padStart(3, "0");

export default function Gallery() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const [fullscreen, setFullscreen] = useState<number | null>(null);

  return (
    <section ref={sectionRef} id="gallery" className="relative min-h-screen py-32 px-6">
      <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-[#0a0a0a] to-[#050505]" />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 1 }}
        className="relative z-10 text-center mb-16"
      >
        <div className="text-xs tracking-[0.5em] uppercase text-[#d4a853] mb-4">Gallery</div>
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-extralight tracking-[0.1em]">
          <span className="text-gradient-subtle">VISUAL</span>
        </h2>
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-extralight tracking-[0.1em] mt-1">
          <span className="text-gradient">JOURNEY</span>
        </h2>
      </motion.div>

      <div className="relative z-10 max-w-6xl mx-auto columns-1 sm:columns-2 lg:columns-3 gap-4">
        {GALLERY_FRAMES.map((f, i) => (
          <motion.div
            key={f}
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            className="break-inside-avoid mb-4 group cursor-pointer"
            onClick={() => setFullscreen(f)}
          >
            <div className="glass-card overflow-hidden transition-all duration-500 group-hover:scale-[1.02] group-hover:glow-accent">
              <img
                src={`/frames/ezgif-frame-${PAD(f)}.png`}
                alt={`Motorcycle angle ${f}`}
                loading="lazy"
                className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
                <div className="text-xs tracking-[0.2em] uppercase text-[#d4a853]">
                  View {String(i + 1).padStart(2, "0")}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {fullscreen !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-[#050505]/95 backdrop-blur-xl flex items-center justify-center p-8 cursor-pointer"
            onClick={() => setFullscreen(null)}
          >
            <motion.img
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              src={`/frames/ezgif-frame-${PAD(fullscreen)}.png`}
              alt="Fullscreen view"
              className="max-w-full max-h-full object-contain"
            />
            <button
              className="absolute top-8 right-8 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white text-xl transition-all"
              onClick={() => setFullscreen(null)}
            >
              ×
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
