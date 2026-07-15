"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

export default function CallToAction() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section ref={sectionRef} className="relative min-h-screen flex flex-col items-center justify-center py-32 px-6">
      <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-[#0a0a0a] to-[#050505]" />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 1 }}
        className="relative z-10 text-center max-w-3xl"
      >
        <div className="text-xs tracking-[0.5em] uppercase text-[#d4a853] mb-6">Experience</div>
        <h2 className="text-4xl md:text-5xl lg:text-7xl font-extralight tracking-[0.1em] mb-8">
          <span className="text-gradient">RIDE THE FUTURE</span>
        </h2>
        <p className="text-sm md:text-base leading-relaxed text-[#666] tracking-wide mb-16 max-w-xl mx-auto">
          Your next adventure starts here. Book a test ride and feel the raw power
          and precision engineering that defines Motoverse.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <motion.a
            href="#"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="group relative px-10 py-4 bg-[#d4a853] text-black text-sm tracking-[0.2em] uppercase font-medium rounded-full overflow-hidden transition-all duration-500"
          >
            <span className="relative z-10">Book a Test Ride</span>
            <div className="absolute inset-0 bg-gradient-to-r from-[#d4a853] to-[#f0d68a] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </motion.a>

          <motion.a
            href="#"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-10 py-4 border border-white/20 text-white text-sm tracking-[0.2em] uppercase rounded-full hover:border-[#d4a853]/50 hover:text-[#d4a853] transition-all duration-500"
          >
            Explore More
          </motion.a>

          <motion.a
            href="#"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-10 py-4 border border-white/10 text-[#666] text-sm tracking-[0.2em] uppercase rounded-full hover:border-white/20 hover:text-white transition-all duration-500"
          >
            Download Brochure
          </motion.a>
        </div>
      </motion.div>

      <div className="relative z-10 mt-32 text-center">
        <div className="text-2xl font-light tracking-[0.3em] uppercase mb-4">
          Moto<span className="text-gradient font-bold">verse</span>
        </div>
        <div className="text-xs tracking-[0.2em] text-[#444]">
          &copy; 2026 Motoverse. All rights reserved.
        </div>
      </div>
    </section>
  );
}
