"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

interface StatProps {
  value: number;
  suffix: string;
  label: string;
  delay: number;
}

function AnimatedStat({ value, suffix, label, delay }: StatProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const timeout = setTimeout(() => {
      let start = 0;
      const duration = 2000;
      const startTime = performance.now();

      const tick = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setCurrent(Math.round(eased * value));
        if (progress < 1) requestAnimationFrame(tick);
      };

      requestAnimationFrame(tick);
    }, delay);

    return () => clearTimeout(timeout);
  }, [isInView, value, delay]);

  return (
    <div ref={ref} className="text-center">
      <div className="text-4xl md:text-6xl lg:text-7xl font-extralight text-gradient tabular-nums">
        {current}
        <span className="text-2xl md:text-3xl ml-1 text-[#888]">{suffix}</span>
      </div>
      <div className="mt-3 text-xs md:text-sm tracking-[0.3em] uppercase text-[#555]">{label}</div>
    </div>
  );
}

export default function Performance() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-200px" });

  return (
    <section
      ref={sectionRef}
      id="performance"
      className="relative min-h-screen flex flex-col items-center justify-center py-32 px-6"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-[#0a0a0a] to-[#050505]" />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 1, ease: "easeOut" }}
        className="relative z-10 text-center mb-20"
      >
        <div className="text-xs tracking-[0.5em] uppercase text-[#d4a853] mb-4">Performance</div>
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-extralight tracking-[0.1em]">
          <span className="text-gradient-subtle">POWER MEETS</span>
        </h2>
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-extralight tracking-[0.1em] mt-1">
          <span className="text-gradient">PRECISION</span>
        </h2>
      </motion.div>

      <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-24 max-w-5xl w-full">
        <AnimatedStat value={47} suffix="HP" label="Peak Power" delay={0} />
        <AnimatedStat value={43} suffix="Nm" label="Peak Torque" delay={200} />
        <AnimatedStat value={170} suffix="km/h" label="Top Speed" delay={400} />
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 1.5, delay: 1 }}
        className="relative z-10 mt-20 max-w-2xl text-center"
      >
        <p className="text-sm md:text-base leading-relaxed text-[#666] tracking-wide">
          Engineered for the enthusiast. Every component calibrated to deliver
          an unmatched riding experience that blurs the line between machine and emotion.
        </p>
      </motion.div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#050505] to-transparent" />
    </section>
  );
}
