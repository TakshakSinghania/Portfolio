"use client";

import React from "react";
import { motion } from "framer-motion";
import CrowdCanvas from "./CrowdCanvas";
import IdentityCard3D from "./IdentityCard3D";
import ScrollHeading from "@/components/ui/ScrollHeading";
import { scrollPageTo } from "@/lib/utils";
import { ArrowDown } from "lucide-react";

export default function Hero() {
  const scrollToProjects = () => {
    const el = document.getElementById("projects");
    if (el) scrollPageTo(el);
  };

  return (
    <section className="relative w-full min-h-[96vh] flex flex-col justify-between bg-pink text-ink overflow-hidden pt-24 md:pt-28 select-none">
      {/* Top Metadata Row: Full-width with controlled padding */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        className="w-full px-6 md:px-12 lg:px-16 xl:px-20 flex flex-wrap items-center justify-between gap-4 text-[11px] font-mono tracking-widest text-ink/60 border-b border-ink/10 pb-4"
      >
        <div className="flex items-center space-x-3">
          <span className="text-ink font-semibold tracking-wider">AVAILABLE FOR SDE ROLES</span>
          <span className="text-ink/30">/</span>
          <span className="text-ink/80">FULL-STACK &amp; SYSTEMS</span>
        </div>
      </motion.div>

      {/* ZONE A: Primary Hero Typography & Identity (Completely Above Crowd) */}
      <div className="w-full px-6 md:px-12 lg:px-16 xl:px-20 pt-8 sm:pt-10 md:pt-14 pb-4">
        {/* Editorial Greeting Prefix */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center gap-3 mb-5 md:mb-7 text-[11px] font-mono tracking-widest text-ink/70 uppercase"
        >
          <span className="px-3 py-1 rounded border border-ink/20 bg-white/70 backdrop-blur-sm text-ink font-bold shadow-sm">
            HELLO WORLD
          </span>
          <span className="text-ink/30">•</span>
          <span className="text-ink/80 font-semibold">I&apos;M</span>
        </motion.div>

        {/* Primary Title Row: Solid Black Monumental Typography + 3D Identity Card */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 md:gap-12">
          <ScrollHeading
            as="h1"
            className="editorial-headline text-ink font-bold tracking-tighter"
            lines={[{ text: "SOFTWARE" }, { text: "ENGINEER" }]}
          />

          {/* 3D Minimal Identity Card (Preserved Flip Card Counterweight) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="self-start sm:self-auto lg:self-center shrink-0"
          >
            <IdentityCard3D />
          </motion.div>
        </div>
      </div>

      {/* DELIBERATE VERTICAL BREATHING SPACE BETWEEN TITLE & CROWD */}
      <div className="w-full h-8 sm:h-12 md:h-16 flex-shrink-0" />

      {/* ZONE B: Dedicated Lower Crowd Region (Occupies lower 36–40% of hero, full viewport width) */}
      <div className="relative w-full h-[32vh] sm:h-[36vh] md:h-[40vh] min-h-[240px] max-h-[380px] overflow-hidden select-none bg-pink">
        {/* Crowd Walking Canvas: Solid Black Line Art Characters against pink */}
        <CrowdCanvas
          src="/images/peeps/all-peeps.png"
          rows={15}
          cols={7}
          className="w-full h-full"
        />
      </div>

      {/* Bottom Bar: Explore Projects & Editorial Status */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.8 }}
        className="w-full px-6 md:px-12 lg:px-16 xl:px-20 py-4 border-t border-ink/10 flex items-center justify-between text-[11px] font-mono tracking-widest text-ink/70 bg-pink"
      >
        <button
          onClick={scrollToProjects}
          className="group flex items-center space-x-2 text-ink hover:text-ink/70 font-semibold transition-colors cursor-pointer focus:outline-none"
        >
          <span>EXPLORE PROJECTS</span>
          <ArrowDown className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-y-1 text-ink" />
        </button>
      </motion.div>
    </section>
  );
}
