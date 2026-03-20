/*
 * GOLDEN THORN — Hero Section (Restored from manus_core)
 * Design: Tropical Luxury Editorial
 * Characterized by Ken Burns animation and rich gradient overlays
 */

import { motion } from "framer-motion";
import { ArrowRight, Play } from 'lucide-react';
import FloatingParticles from "./FloatingParticles";

const HeroSection = () => {
  return (
    <section id="orchard" className="relative h-screen min-h-[700px] flex items-end overflow-hidden">
      {/* Background Image with Ken Burns effect */}
      <div className="absolute inset-0">
        <motion.img
          src="https://d2xsxph8kpxj0f.cloudfront.net/310519663453895864/ZiEwHnknS5aaDNW2CQN8S4/hero-orchard-2WmBGzt7wVmdjWNTSqapkg.webp"
          alt="Golden Thorn Orchard"
          className="w-full h-full object-cover"
          initial={{ scale: 1.1, x: "1%", y: "1%" }}
          animate={{ scale: 1, x: 0, y: 0 }}
          transition={{
            duration: 20,
            repeat: Infinity,
            repeatType: "mirror",
            ease: "easeInOut"
          }}
        />
        {/* Gradient overlays for depth and legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-[oklch(0.15_0.05_155)] via-[oklch(0.15_0.05_155)/40%] to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[oklch(0.15_0.05_155)/60%] to-transparent" />
        <FloatingParticles count={30} />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-[1280px] mx-auto px-6 lg:px-8 pb-32 w-full">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="flex items-center gap-3 mb-4 bg-white/5 border border-white/10 w-fit px-4 py-2 rounded-full backdrop-blur-md"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_rgba(52,211,153,0.5)]" />
            <span className="text-[0.6rem] font-sans font-bold tracking-[0.25em] uppercase text-white/90">Harvest in Progress</span>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-[oklch(0.65_0.12_75)] font-sans font-bold tracking-[0.2em] uppercase text-[0.65rem] mb-6"
          >
            Raub, Pahang · Est. 1987
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="font-serif font-bold text-5xl md:text-6xl lg:text-7xl text-white leading-[1.05] mb-6"
          >
            1,000 Acres of
            <br />
            <span className="italic font-normal text-[oklch(0.78_0.10_75)]">Heritage.</span>
            <br />
            A New Era of
            <br />
            Durian.
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-base font-sans font-light text-white/80 leading-relaxed mb-10 max-w-md"
          >
            Malaysia's most technologically advanced durian estate. From IoT-monitored orchards to nitrogen-frozen delivery — precision at every step.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-wrap gap-4"
          >
            <a href="#cultivars">
              <button className="bg-[oklch(0.65_0.12_75)] text-[oklch(0.22_0.06_155)] px-8 py-4 text-[0.7rem] font-sans font-bold tracking-[0.15em] uppercase flex items-center gap-3 hover:bg-[oklch(0.78_0.10_75)] transition-all duration-300">
                Shop Premium Durian
                <ArrowRight size={14} />
              </button>
            </a>
            <a href="#traceability">
              <button className="border border-white/30 text-white px-8 py-4 text-[0.7rem] font-sans font-bold tracking-[0.15em] uppercase flex items-center gap-3 hover:bg-white hover:text-[oklch(0.22_0.06_155)] transition-all duration-300">
                <Play size={13} fill="currentColor" />
                Explore the Orchard
              </button>
            </a>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
        className="absolute bottom-8 right-8 z-10 flex flex-col items-center gap-2"
      >
        <div className="w-px h-12 bg-gradient-to-b from-transparent to-[oklch(0.65_0.12_75)]" />
        <span className="text-[0.6rem] font-sans font-bold tracking-[0.2em] uppercase text-white/60 rotate-90 origin-center mt-2">Scroll</span>
      </motion.div>
    </section>
  );
};

export default HeroSection;
