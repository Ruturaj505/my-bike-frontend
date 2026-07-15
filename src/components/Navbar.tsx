"use client";

import { useState, useEffect } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#050505]/90 backdrop-blur-xl border-b border-white/5 py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <div className="text-xl font-light tracking-[0.3em] uppercase">
          Moto<span className="text-gradient font-bold">verse</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm tracking-[0.15em] uppercase text-[#888]">
          <a href="#hero" className="hover:text-white transition-colors duration-300">Home</a>
          <a href="#performance" className="hover:text-white transition-colors duration-300">Performance</a>
          <a href="#design" className="hover:text-white transition-colors duration-300">Design</a>
          <a href="#showcase" className="hover:text-white transition-colors duration-300">Showcase</a>
          <a href="#gallery" className="hover:text-white transition-colors duration-300">Gallery</a>
          <a href="#specs" className="hover:text-white transition-colors duration-300">Specs</a>
        </div>
      </div>
    </nav>
  );
}
