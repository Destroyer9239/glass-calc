"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import GlassPanel from "./GlassPanel";

const links = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Talks", href: "#work" },
  { label: "Contact", href: "#contact" },
];

export default function NavBar() {
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.04], [0, 1]);
  const y = useTransform(scrollYProgress, [0, 0.04], [-20, 0]);

  return (
    <motion.nav
      style={{ opacity, y }}
      className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-full max-w-2xl px-4"
    >
      <GlassPanel parallax={false} className="px-6 py-3 flex items-center justify-between">
        <span className="font-display font-semibold text-white/90 tracking-tight text-sm">
          SteveTechArc
        </span>
        <ul className="flex gap-6">
          {links.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                className="text-sm text-white/50 hover:text-white transition-colors duration-200 font-medium"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </GlassPanel>
    </motion.nav>
  );
}
