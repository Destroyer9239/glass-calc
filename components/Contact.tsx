"use client";
import { motion } from "framer-motion";
import GlassPanel from "./GlassPanel";

const QUINT: [number, number, number, number] = [0.22, 1, 0.36, 1];

const SOCIALS = [
  { label: "GitHub", href: "#" },
  { label: "LinkedIn", href: "#" },
  { label: "Twitter", href: "#" },
];

export default function Contact() {
  return (
    <section id="contact" className="px-4 md:px-6 py-32 max-w-4xl mx-auto text-center relative">

      {/* Ambient glow */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="w-[500px] h-[500px] rounded-full bg-indigo-600/[0.06] blur-[100px]" />
      </div>

      <div className="overflow-hidden mb-6 relative z-10">
        <motion.h2
          initial={{ y: "100%" }}
          whileInView={{ y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: QUINT }}
          className="text-[clamp(2.2rem,6vw,5rem)] font-display font-bold text-white leading-tight"
        >
          Let&apos;s build something extraordinary.
        </motion.h2>
      </div>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.85, ease: QUINT, delay: 0.2 }}
        className="text-white/40 mb-14 text-lg relative z-10"
      >
        Available for select engagements and senior advisory roles.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.85, ease: QUINT, delay: 0.35 }}
        className="relative z-10"
      >
        <GlassPanel className="p-10 max-w-lg mx-auto">
          <a
            href="mailto:hello@stevetacharc.dev"
            className="block text-xl md:text-2xl font-display font-semibold text-indigo-300 hover:text-indigo-100 transition-colors duration-200 mb-8 break-all"
          >
            hello@stevetacharc.dev
          </a>
          <div className="flex justify-center gap-3 flex-wrap">
            {SOCIALS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                className="px-5 py-2 text-sm text-white/45 hover:text-white border border-white/[0.07] hover:border-white/20 rounded-full transition-all duration-200"
              >
                {s.label}
              </a>
            ))}
          </div>
        </GlassPanel>
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.6 }}
        className="mt-16 text-[10px] text-white/20 tracking-[0.25em] uppercase relative z-10"
      >
        © 2025 SteveTechArc — Built with Next.js 15 + Framer Motion + Lenis
      </motion.p>
    </section>
  );
}
