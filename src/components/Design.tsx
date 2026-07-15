"use client";

import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";

const HOTSPOTS = [
  {
    id: "headlight",
    name: "Headlight",
    description: "Signature LED headlight with integrated DRLs for maximum visibility and presence.",
    icon: "💡",
    frameIdx: 0,
  },
  {
    id: "tank",
    name: "Fuel Tank",
    description: "Sculpted 12L fuel tank with ergonomic knee recesses for optimal rider comfort.",
    icon: "⛽",
    frameIdx: 68,
  },
  {
    id: "wheels",
    name: "Alloy Wheels",
    description: "17-inch lightweight alloy wheels with dual-tone finish for agile handling.",
    icon: "⭕",
    frameIdx: 135,
  },
  {
    id: "exhaust",
    name: "Exhaust",
    description: "Tuned exhaust system delivering a rich, throaty note at every rev.",
    icon: "🔥",
    frameIdx: 180,
  },
  {
    id: "cluster",
    name: "Instrument Cluster",
    description: "Fully digital instrument cluster with gear indicator, trip meter, and shift light.",
    icon: "📊",
    frameIdx: 34,
  },
];

export default function Design() {
  const [active, setActive] = useState<string | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const activeHotspot = HOTSPOTS.find((h) => h.id === active);

  return (
    <section
      ref={sectionRef}
      id="design"
      className="relative min-h-screen py-32 px-6"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-[#080808] to-[#050505]" />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 1 }}
        className="relative z-10 text-center mb-20"
      >
        <div className="text-xs tracking-[0.5em] uppercase text-[#d4a853] mb-4">Design</div>
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-extralight tracking-[0.1em]">
          <span className="text-gradient-subtle">CRAFTED WITH</span>
        </h2>
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-extralight tracking-[0.1em] mt-1">
          <span className="text-gradient">INTENT</span>
        </h2>
      </motion.div>

      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="relative w-full aspect-video max-h-[60vh] rounded-2xl overflow-hidden glass-card">
          <img
            src={`/frames/ezgif-frame-001.png`}
            alt="Motorcycle"
            className="w-full h-full object-contain p-8"
          />

          {HOTSPOTS.map((h, i) => {
            const positions = [
              { top: "30%", left: "48%" },
              { top: "40%", left: "42%" },
              { top: "65%", left: "35%" },
              { top: "60%", left: "62%" },
              { top: "25%", left: "52%" },
            ];
            return (
              <button
                key={h.id}
                onClick={() => setActive(active === h.id ? null : h.id)}
                className="absolute group"
                style={positions[i]}
              >
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
                    active === h.id
                      ? "bg-[#d4a853] scale-125"
                      : "bg-white/10 hover:bg-[#d4a853]/50 hotspot-pulse"
                  }`}
                >
                  <div className="w-2 h-2 rounded-full bg-white" />
                </div>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          {activeHotspot && (
            <motion.div
              key={activeHotspot.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="mt-8 max-w-md mx-auto glass-card-strong p-8 text-center"
            >
              <div className="text-3xl mb-4">{activeHotspot.icon}</div>
              <h3 className="text-xl font-light tracking-[0.1em] text-gradient mb-3">
                {activeHotspot.name}
              </h3>
              <p className="text-sm text-[#888] leading-relaxed">
                {activeHotspot.description}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
