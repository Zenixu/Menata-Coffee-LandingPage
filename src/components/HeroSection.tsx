import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { BRAND } from "../lib/constants";
import { useOpenStatus } from "../hooks/useOpenStatus";

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { isOpen, nextEvent } = useOpenStatus();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const blurValue = useTransform(scrollYProgress, [0, 0.5], ["0px", "10px"]);

  const handleScroll = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative w-full min-h-[100svh] overflow-hidden flex items-center justify-center bg-[#1A1310]"
    >
      {/* Background Layer (Video) */}
      <motion.div
        style={{ y: imgY, filter: `blur(${blurValue})` }}
        className="absolute inset-0 scale-110 origin-top overflow-hidden"
      >
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover opacity-60"
        >
          <source src="/images/hero.mp4" type="video/mp4" />
        </video>
        
        {/* Dynamic Overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#1A1310]/90 via-[#1A1310]/40 to-[#1A1310]" />
        <div className="absolute inset-0 bg-[#1A1310]/20 backdrop-blur-[1px]" />
      </motion.div>

      {/* Floating Light Orbs for "Hidden Gem" Vibe */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div 
          animate={{ 
            x: [0, 100, 0], 
            y: [0, 50, 0],
            opacity: [0.2, 0.4, 0.2] 
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/4 left-1/4 w-[40vw] h-[40vw] bg-[#D4A373]/10 rounded-full blur-[120px]" 
        />
        <motion.div 
          animate={{ 
            x: [0, -80, 0], 
            y: [0, 100, 0],
            opacity: [0.1, 0.3, 0.1] 
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-1/4 right-1/4 w-[30vw] h-[30vw] bg-[#6B4226]/20 rounded-full blur-[100px]" 
        />
      </div>

      {/* Content */}
      <motion.div
        style={{ y: textY, opacity }}
        className="relative z-10 max-w-6xl mx-auto px-6 md:px-12 w-full pt-32 pb-20 flex flex-col items-center text-center"
      >
        {/* Status Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex items-center gap-3 px-8 py-3 rounded-full mb-10 border shadow-[0_20px_50px_rgba(0,0,0,0.3)] group/badge"
          style={{
            background: "rgba(26,19,16,0.85)",
            borderColor: "rgba(212,163,115,0.4)",
            backdropFilter: "blur(16px)",
          }}
        >
          <span className="relative flex h-3 w-3">
            <span
              className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
              style={{ background: isOpen ? "#4ade80" : "#f87171" }}
            />
            <span
              className="relative inline-flex rounded-full h-3 w-3"
              style={{ background: isOpen ? "#22c55e" : "#ef4444" }}
            />
          </span>
          <span className="text-[11px] md:text-sm font-body font-bold tracking-[0.2em] uppercase text-white">
            {isOpen ? "Now Brewing" : "Resting Now"} 
            <span className="mx-3 text-[#D4A373] opacity-50">|</span>
            <span className="text-[#D4A373] group-hover/badge:text-white transition-colors duration-300">{nextEvent}</span>
          </span>
        </motion.div>

        {/* Headline */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <h1 className="font-heading text-6xl md:text-8xl lg:text-9xl font-medium leading-[0.9] mb-8 text-white tracking-tight">
            Temukan <br />
            <span className="italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-[#D4A373] via-[#E8C07D] to-[#D4A373]">
              Ketenangan
            </span>
          </h1>
          
          {/* Subtle Decorative Line */}
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: "100px" }}
            transition={{ delay: 1, duration: 1.5 }}
            className="h-px bg-gradient-to-r from-transparent via-[#D4A373] to-transparent mx-auto mb-8"
          />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="font-body text-lg md:text-xl text-white/70 max-w-2xl mx-auto mb-12 leading-relaxed"
        >
          Sebuah <span className="text-white italic">hidden gem</span> di jantung Cianjur. 
          Ruang di mana aroma kopi bertemu dengan keasrian courtyard yang menenangkan.
        </motion.p>

        {/* Actions */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          <button
            onClick={() => handleScroll("#menu")}
            className="group relative px-12 py-5 rounded-full font-body font-bold text-base transition-all duration-500 bg-white text-[#1A1310] hover:bg-[#D4A373] hover:text-white hover:scale-105 active:scale-95 shadow-[0_20px_50px_rgba(212,163,115,0.3)]"
          >
            Jelajahi Menu
          </button>
          
          <a
            href={`https://wa.me/${BRAND.whatsapp}?text=Halo%20Menata%20Coffee%2C%20saya%20ingin%20reservasi`}
            target="_blank"
            rel="noopener noreferrer"
            className="group px-12 py-5 rounded-full font-body font-bold text-base transition-all duration-500 border border-white/30 text-white hover:bg-white/10 hover:border-white active:scale-95 flex items-center gap-3"
          >
            Reservasi Meja
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll Hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        style={{ opacity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
      >
        <span className="text-[10px] tracking-[0.4em] uppercase font-bold text-[#D4A373]/60">
          Scroll to Explore
        </span>
        <div className="w-px h-12 bg-gradient-to-b from-[#D4A373] to-transparent" />
      </motion.div>

      {/* Grain Overlay for Cinematic Feel */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03] mix-blend-overlay">
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <filter id="noiseFilter">
            <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
          </filter>
          <rect width="100%" height="100%" filter="url(#noiseFilter)" />
        </svg>
      </div>
    </section>
  );
}

