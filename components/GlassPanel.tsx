"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

interface GlassPanelProps {
  children: React.ReactNode;
  className?: string;
  parallax?: boolean;
}

export default function GlassPanel({ children, className = "", parallax = true }: GlassPanelProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "-15%"]);

  return (
    <motion.div
      ref={ref}
      style={parallax ? { y } : {}}
      className={`relative backdrop-blur-3xl bg-white/[0.04] border border-white/[0.08] rounded-2xl shadow-[0_8px_40px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.07)] overflow-hidden ${className}`}
    >
      {children}
    </motion.div>
  );
}
