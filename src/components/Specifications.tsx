"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const SPECS = [
  { category: "Engine", items: [
    { label: "Type", value: "Single Cylinder, 4-Stroke" },
    { label: "Displacement", value: "199.6 cc" },
    { label: "Max Power", value: "47 HP @ 9,000 RPM" },
    { label: "Max Torque", value: "43 Nm @ 7,000 RPM" },
    { label: "Cooling", value: "Liquid Cooled" },
  ]},
  { category: "Chassis", items: [
    { label: "Frame", value: "Trellis Frame" },
    { label: "Front Suspension", value: "43mm USD Forks" },
    { label: "Rear Suspension", value: "Monoshock" },
    { label: "Front Brake", value: "300mm Disc" },
    { label: "Rear Brake", value: "230mm Disc" },
  ]},
  { category: "Dimensions", items: [
    { label: "Wheelbase", value: "1,345 mm" },
    { label: "Seat Height", value: "810 mm" },
    { label: "Ground Clearance", value: "165 mm" },
    { label: "Kerb Weight", value: "157 kg" },
    { label: "Fuel Tank", value: "12 Liters" },
  ]},
  { category: "Performance", items: [
    { label: "Top Speed", value: "170 km/h" },
    { label: "0-60 km/h", value: "3.1 seconds" },
    { label: "0-100 km/h", value: "6.8 seconds" },
    { label: "Mileage", value: "35 km/l" },
    { label: "Gearbox", value: "6-Speed" },
  ]},
];

export default function Specifications() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section ref={sectionRef} id="specs" className="relative min-h-screen py-32 px-6">
      <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-[#080808] to-[#050505]" />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 1 }}
        className="relative z-10 text-center mb-20"
      >
        <div className="text-xs tracking-[0.5em] uppercase text-[#d4a853] mb-4">Technical</div>
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-extralight tracking-[0.1em]">
          <span className="text-gradient-subtle">SPECIFICATIONS</span>
        </h2>
      </motion.div>

      <div className="relative z-10 max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
        {SPECS.map((group, gi) => (
          <motion.div
            key={group.category}
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: gi * 0.15 }}
            className="glass-card-strong p-8"
          >
            <h3 className="text-sm tracking-[0.3em] uppercase text-[#d4a853] mb-6 font-medium">
              {group.category}
            </h3>
            <div className="space-y-4">
              {group.items.map((item) => (
                <div key={item.label} className="flex items-center justify-between">
                  <span className="text-sm text-[#666]">{item.label}</span>
                  <span className="text-sm text-white font-light">{item.value}</span>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
