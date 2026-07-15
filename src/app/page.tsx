"use client";

import { useEffect, useRef, useState } from "react";
import Hero from "@/components/Hero";
import Performance from "@/components/Performance";
import Design from "@/components/Design";
import Showcase3D from "@/components/Showcase3D";
import Gallery from "@/components/Gallery";
import Specifications from "@/components/Specifications";
import CallToAction from "@/components/CallToAction";
import Navbar from "@/components/Navbar";

const TOTAL_FRAMES = 271;

export default function Home() {
  const [loaded, setLoaded] = useState(false);
  const [loadProgress, setLoadProgress] = useState(0);
  const frameImages = useRef<HTMLImageElement[]>([]);

  useEffect(() => {
    let loadedCount = 0;
    const totalToLoad = 40;
    const batchStart = 0;
    const batchEnd = Math.min(totalToLoad, TOTAL_FRAMES);

    for (let i = batchStart; i < batchEnd; i++) {
      const img = new Image();
      img.src = `/frames/ezgif-frame-${String(i + 1).padStart(3, "0")}.png`;
      img.onload = () => {
        loadedCount++;
        setLoadProgress(Math.round((loadedCount / (batchEnd - batchStart)) * 100));
        if (loadedCount >= batchEnd - batchStart) {
          setLoaded(true);
        }
      };
      img.onerror = () => {
        loadedCount++;
        setLoadProgress(Math.round((loadedCount / (batchEnd - batchStart)) * 100));
        if (loadedCount >= batchEnd - batchStart) {
          setLoaded(true);
        }
      };
      frameImages.current[i] = img;
    }
  }, []);

  if (!loaded) {
    return (
      <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050505]">
        <div className="mb-8 text-4xl font-light tracking-widest text-white">
          MOTO<span className="text-gradient font-bold">VERSE</span>
        </div>
        <div className="w-64 h-[2px] bg-[#1a1a1a] rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[#d4a853] to-[#f0d68a] transition-all duration-300 ease-out"
            style={{ width: `${loadProgress}%` }}
          />
        </div>
        <div className="mt-4 text-xs tracking-[0.3em] text-[#555] uppercase">
          Loading Experience {loadProgress}%
        </div>
      </div>
    );
  }

  return (
    <main className="relative">
      <Navbar />
      <Hero />
      <Performance />
      <Design />
      <Showcase3D />
      <Gallery />
      <Specifications />
      <CallToAction />
    </main>
  );
}
