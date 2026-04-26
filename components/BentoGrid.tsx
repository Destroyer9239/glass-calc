"use client";
import { useRef, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";
import GlassPanel from "./GlassPanel";

const QUINT: [number, number, number, number] = [0.22, 1, 0.36, 1];

function AnimatedCounter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    const duration = 1600;
    const startTime = performance.now();
    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [inView, target]);

  return <span ref={ref}>{count}{suffix}</span>;
}

function SalesforceBadge() {
  return (
    <div className="relative flex items-center gap-4">
      {/* Shimmer sweep */}
      <div
        className="absolute inset-0 pointer-events-none overflow-hidden rounded-xl"
        aria-hidden
      >
        <div
          className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent"
          style={{ animation: "shimmer 2.6s ease-in-out infinite", transform: "skewX(-20deg)" }}
        />
      </div>

      <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#00A1E0] to-[#005B8D] flex items-center justify-center shadow-[0_0_24px_rgba(0,161,224,0.45)] shrink-0">
        <svg viewBox="0 0 24 24" className="w-7 h-7 fill-white">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
        </svg>
      </div>
      <div>
        <p className="text-[10px] tracking-widest uppercase text-white/35 mb-0.5">Certified</p>
        <p className="font-display font-bold text-white text-lg leading-tight">Salesforce MVP</p>
        <p className="text-xs text-[#00A1E0] mt-0.5">3× Platform Developer</p>
      </div>
    </div>
  );
}

const STATS = [
  { value: 12, suffix: "+", label: "Years Exp." },
  { value: 85, suffix: "+", label: "Projects" },
  { value: 40, suffix: "k", label: "GitHub Stars" },
];

const cardVariants = {
  hidden: { opacity: 0, y: 36 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: QUINT, delay: i * 0.1 },
  }),
};

export default function BentoGrid() {
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, { once: true, margin: "-80px" });

  return (
    <section id="work" className="px-4 md:px-6 py-24 max-w-7xl mx-auto">

      {/* Section heading */}
      <div className="overflow-hidden mb-14">
        <motion.h2
          initial={{ y: "100%" }}
          whileInView={{ y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: QUINT }}
          className="text-[clamp(2rem,5vw,4rem)] font-display font-bold text-white"
        >
          Selected Work
        </motion.h2>
      </div>

      {/* 12-column grid */}
      <div
        ref={containerRef}
        className="grid grid-cols-12 gap-3 md:gap-4"
        style={{ gridAutoRows: "minmax(200px, auto)" }}
      >

        {/* ── Card 1: Featured Talk ── col-span-6, row-span-2 */}
        <motion.div
          custom={0}
          variants={cardVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="col-span-12 md:col-span-6 row-span-2"
        >
          <GlassPanel className="h-full p-8 flex flex-col justify-between group cursor-pointer hover:bg-white/[0.06] transition-colors duration-500 min-h-[420px] md:min-h-0">
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="text-[10px] tracking-[0.3em] uppercase text-indigo-400 font-medium">
                  Featured Talk
                </span>
                <div className="flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-400 shadow-[0_0_6px_rgba(74,222,128,0.8)]" />
                  <span className="text-[10px] text-white/30">Live Replay</span>
                </div>
              </div>

              <h3 className="text-2xl md:text-3xl font-display font-bold text-white leading-tight mb-4">
                The Future of Frontend Architecture at Scale
              </h3>
              <p className="text-white/45 text-sm leading-relaxed max-w-sm">
                Exploring micro-frontends, edge rendering, and AI-driven UI at Dreamforce 2024.
                Deep dive into patterns that power 200M-request/day systems.
              </p>
            </div>

            <div className="flex items-center justify-between mt-6 pt-6 border-t border-white/[0.06]">
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2">
                  {[0, 1, 2].map((i) => (
                    <div
                      key={i}
                      className="w-7 h-7 rounded-full border border-white/[0.12] bg-gradient-to-br from-indigo-500 to-violet-600"
                      style={{ zIndex: 3 - i }}
                    />
                  ))}
                </div>
                <span className="text-xs text-white/35">2,400 attendees</span>
              </div>

              <motion.div
                whileHover={{ x: 4 }}
                transition={{ duration: 0.2 }}
                className="w-9 h-9 rounded-full bg-white/[0.04] border border-white/[0.08] flex items-center justify-center group-hover:bg-indigo-500/20 group-hover:border-indigo-500/30 transition-colors duration-300"
              >
                <svg className="w-4 h-4 text-white/70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </motion.div>
            </div>

            {/* Hover glow */}
            <div className="absolute inset-0 rounded-2xl bg-indigo-500/0 group-hover:bg-indigo-500/[0.04] transition-colors duration-500 pointer-events-none" />
          </GlassPanel>
        </motion.div>

        {/* ── Card 2: Salesforce MVP Badge ── col-span-3 */}
        <motion.div
          custom={1}
          variants={cardVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="col-span-12 sm:col-span-6 md:col-span-3"
        >
          <GlassPanel className="h-full p-7 flex flex-col justify-center min-h-[200px]">
            <SalesforceBadge />
          </GlassPanel>
        </motion.div>

        {/* ── Card 3: Live Tech Stats ── col-span-3 */}
        <motion.div
          custom={2}
          variants={cardVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="col-span-12 sm:col-span-6 md:col-span-3"
        >
          <GlassPanel className="h-full p-7 flex flex-col justify-between min-h-[200px]">
            <span className="text-[10px] tracking-[0.3em] uppercase text-white/35 font-medium">
              Live Stats
            </span>
            <div className="space-y-4">
              {STATS.map((s) => (
                <div key={s.label} className="flex items-baseline justify-between gap-2">
                  <span className="text-xs text-white/40">{s.label}</span>
                  <span className="text-2xl font-display font-bold text-white tabular-nums">
                    <AnimatedCounter target={s.value} suffix={s.suffix} />
                  </span>
                </div>
              ))}
            </div>
          </GlassPanel>
        </motion.div>

        {/* ── Card 4: Recent Project ── col-span-4 */}
        <motion.div
          custom={1.5}
          variants={cardVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="col-span-12 sm:col-span-6 md:col-span-4"
        >
          <GlassPanel className="h-full p-7 flex flex-col justify-between group cursor-pointer hover:bg-white/[0.06] transition-colors duration-300 min-h-[180px]">
            <div className="flex items-center justify-between">
              <span className="text-[10px] tracking-[0.3em] uppercase text-violet-400 font-medium">Next.js 15</span>
              <div className="w-2 h-2 rounded-full bg-green-400 shadow-[0_0_8px_rgba(74,222,128,0.8)]" />
            </div>
            <div>
              <h4 className="font-display font-semibold text-white text-lg mb-1">Edge Commerce Platform</h4>
              <p className="text-white/35 text-xs">99.9% uptime · 40ms avg TTFB · 2M req/day</p>
            </div>
          </GlassPanel>
        </motion.div>

        {/* ── Card 5: Tech Stack Tags ── col-span-4 */}
        <motion.div
          custom={2}
          variants={cardVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="col-span-12 sm:col-span-6 md:col-span-4"
        >
          <GlassPanel className="h-full p-7 flex flex-col justify-between min-h-[180px]">
            <span className="text-[10px] tracking-[0.3em] uppercase text-white/35 font-medium">Stack</span>
            <div className="flex flex-wrap gap-2">
              {["React", "Next.js", "TypeScript", "Salesforce", "GraphQL", "Edge", "Tailwind"].map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 text-xs rounded-full bg-white/[0.05] border border-white/[0.08] text-white/65 hover:border-indigo-500/30 hover:text-white/90 transition-colors duration-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          </GlassPanel>
        </motion.div>

        {/* ── Card 6: Quote ── col-span-4 */}
        <motion.div
          custom={2.5}
          variants={cardVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="col-span-12 md:col-span-4"
        >
          <GlassPanel className="h-full p-7 flex flex-col justify-center min-h-[180px]">
            <div className="w-6 h-px bg-indigo-500/50 mb-4" />
            <blockquote className="text-white/60 text-sm leading-relaxed italic">
              "Code is poetry, but architecture is the epic that lets it scale."
            </blockquote>
            <p className="mt-4 text-[10px] text-white/25 tracking-widest uppercase">SteveTechArc</p>
          </GlassPanel>
        </motion.div>

      </div>
    </section>
  );
}
