"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const QUINT: [number, number, number, number] = [0.22, 1, 0.36, 1];
const TITLE_LINES = ["Senior", "Frontend", "Architect."];

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "28%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.55], [1, 0]);

  return (
    <section
      ref={ref}
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center px-6 overflow-hidden"
    >
      <motion.div style={{ y, opacity }} className="text-center max-w-5xl mx-auto w-full">

        {/* Eyebrow */}
        <div className="overflow-hidden mb-6">
          <motion.p
            initial={{ y: "110%" }}
            animate={{ y: 0 }}
            transition={{ duration: 0.9, ease: QUINT, delay: 0.15 }}
            className="text-xs font-medium tracking-[0.4em] text-indigo-400 uppercase"
          >
            SteveTechArc · Portfolio
          </motion.p>
        </div>

        {/* Mask-slide heading — each word slides up from a clip */}
        <div className="mb-8">
          {TITLE_LINES.map((word, i) => (
            <div key={word} className="overflow-hidden leading-none">
              <motion.h1
                initial={{ y: "105%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1.05, ease: QUINT, delay: 0.25 + i * 0.12 }}
                className="block text-[clamp(3.8rem,11vw,10rem)] font-display font-bold tracking-tight text-white"
                style={{ lineHeight: 0.95 }}
              >
                {word}
              </motion.h1>
            </div>
          ))}
        </div>

        {/* Subtitle */}
        <div className="overflow-hidden">
          <motion.p
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.9, ease: QUINT, delay: 0.72 }}
            className="text-lg md:text-xl text-white/45 max-w-lg mx-auto leading-relaxed"
          >
            Crafting immersive digital experiences at the intersection of design,
            performance engineering, and Salesforce.
          </motion.p>
        </div>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: QUINT, delay: 1.0 }}
          className="mt-12 flex items-center justify-center gap-4 flex-wrap"
        >
          <a
            href="#work"
            className="px-8 py-3.5 bg-indigo-500/15 border border-indigo-500/30 text-indigo-200 rounded-full text-sm font-medium hover:bg-indigo-500/25 hover:border-indigo-400/50 transition-all duration-300"
          >
            View Work
          </a>
          <a
            href="#contact"
            className="px-8 py-3.5 text-white/45 hover:text-white text-sm font-medium transition-colors duration-200"
          >
            Get in Touch →
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none"
      >
        <span className="text-[9px] tracking-[0.25em] text-white/25 uppercase">Scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-white/25 to-transparent" />
      </motion.div>

      {/* Ambient radial glow */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="w-[600px] h-[600px] rounded-full bg-indigo-600/[0.07] blur-[120px]" />
      </div>
    </section>
  );
}
