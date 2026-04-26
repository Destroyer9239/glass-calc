"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import GlassPanel from "./GlassPanel";

const QUINT: [number, number, number, number] = [0.22, 1, 0.36, 1];

const SKILLS = [
  { label: "Frontend Architecture", pct: 95 },
  { label: "Salesforce Platform", pct: 90 },
  { label: "Performance Engineering", pct: 88 },
  { label: "Design Systems", pct: 85 },
];

export default function About() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], ["-4%", "4%"]);

  return (
    <section ref={ref} id="about" className="px-4 md:px-6 py-28 max-w-7xl mx-auto overflow-hidden">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">

        {/* Left — copy */}
        <div>
          <div className="overflow-hidden mb-6">
            <motion.h2
              initial={{ y: "100%" }}
              whileInView={{ y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: QUINT }}
              className="text-[clamp(2rem,4.5vw,3.8rem)] font-display font-bold text-white leading-tight"
            >
              Building at the<br />edge of what&apos;s possible
            </motion.h2>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.85, ease: QUINT, delay: 0.2 }}
            className="text-white/45 leading-relaxed mb-8"
          >
            12+ years crafting high-performance web experiences. From Salesforce platform
            engineering to cutting-edge Next.js applications, I bridge the gap between
            enterprise requirements and modern frontend excellence.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.85, ease: QUINT, delay: 0.35 }}
            className="flex flex-wrap gap-4"
          >
            {[
              { num: "12+", label: "Years" },
              { num: "85+", label: "Projects" },
              { num: "3×", label: "SF Certified" },
            ].map(({ num, label }) => (
              <div key={label} className="text-center">
                <p className="text-3xl font-display font-bold text-white">{num}</p>
                <p className="text-xs text-white/35 mt-0.5 tracking-wider uppercase">{label}</p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right — skill bars with horizontal parallax */}
        <motion.div style={{ x }} className="space-y-3">
          {SKILLS.map(({ label, pct }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.75, ease: QUINT, delay: i * 0.1 }}
            >
              <GlassPanel parallax={false} className="px-5 py-4">
                <div className="flex justify-between text-sm mb-2.5">
                  <span className="text-white/75 font-medium">{label}</span>
                  <span className="text-white/30 tabular-nums">{pct}%</span>
                </div>
                <div className="h-0.5 rounded-full bg-white/[0.07] overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${pct}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.3, ease: QUINT, delay: 0.3 + i * 0.1 }}
                    className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-500"
                  />
                </div>
              </GlassPanel>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
