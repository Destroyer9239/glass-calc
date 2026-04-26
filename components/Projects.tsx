"use client";
import { motion } from "framer-motion";
import GlassPanel from "./GlassPanel";

const QUINT: [number, number, number, number] = [0.22, 1, 0.36, 1];

const PROJECTS = [
  {
    title: "Apex Commerce Engine",
    desc: "Enterprise-scale Salesforce Commerce Cloud implementation serving 2M+ daily users with sub-200ms response times.",
    tags: ["Salesforce", "LWC", "Node.js", "Heroku"],
    year: "2024",
    accent: "from-indigo-500/10 to-violet-500/10",
    border: "group-hover:border-indigo-500/20",
  },
  {
    title: "Real-Time Analytics Dashboard",
    desc: "Sub-100ms latency data visualization platform built on Next.js Edge Runtime with WebSocket streams.",
    tags: ["Next.js 15", "WebSockets", "D3.js", "Edge"],
    year: "2024",
    accent: "from-cyan-500/10 to-blue-500/10",
    border: "group-hover:border-cyan-500/20",
  },
  {
    title: "Design System Core",
    desc: "Cross-platform component library with 200+ accessible, fully-themeable components. Used by 12 product teams.",
    tags: ["React", "Radix UI", "Storybook", "Figma"],
    year: "2023",
    accent: "from-violet-500/10 to-pink-500/10",
    border: "group-hover:border-violet-500/20",
  },
  {
    title: "AI-Powered Code Review",
    desc: "Automated PR review pipeline integrated with Salesforce Flow, cutting review time by 60%.",
    tags: ["Claude API", "GitHub Actions", "TypeScript"],
    year: "2023",
    accent: "from-emerald-500/10 to-teal-500/10",
    border: "group-hover:border-emerald-500/20",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="px-4 md:px-6 py-24 max-w-7xl mx-auto">

      <div className="overflow-hidden mb-14">
        <motion.h2
          initial={{ y: "100%" }}
          whileInView={{ y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: QUINT }}
          className="text-[clamp(2rem,5vw,4rem)] font-display font-bold text-white"
        >
          Projects
        </motion.h2>
      </div>

      <div className="space-y-3">
        {PROJECTS.map((p, i) => (
          <motion.div
            key={p.title}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.85, ease: QUINT, delay: i * 0.08 }}
          >
            <GlassPanel
              parallax={false}
              className={`p-6 md:p-8 bg-gradient-to-br ${p.accent} group cursor-pointer ${p.border} transition-all duration-300`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                <div className="flex-1">
                  <h3 className="font-display font-bold text-white text-xl mb-2">{p.title}</h3>
                  <p className="text-white/45 text-sm leading-relaxed max-w-xl">{p.desc}</p>
                  <div className="flex flex-wrap gap-2 mt-4">
                    {p.tags.map((t) => (
                      <span
                        key={t}
                        className="text-xs px-2.5 py-1 rounded-full bg-white/[0.06] border border-white/[0.07] text-white/55"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-4 shrink-0">
                  <span className="text-white/25 text-sm font-medium">{p.year}</span>
                  <motion.div
                    whileHover={{ x: 4 }}
                    transition={{ duration: 0.2 }}
                    className="w-9 h-9 rounded-full border border-white/[0.08] flex items-center justify-center group-hover:border-white/25 group-hover:bg-white/[0.05] transition-all duration-300"
                  >
                    <svg className="w-4 h-4 text-white/50 group-hover:text-white/80 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </motion.div>
                </div>
              </div>
            </GlassPanel>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
