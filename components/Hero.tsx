"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import ServerStatus from "./ServerStatus";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function Hero() {
  return (
    <section className="relative h-[92vh] min-h-[620px] w-full overflow-hidden">
      {/* Background video */}
      <video
        className="absolute inset-0 h-full w-full object-cover"
        autoPlay
        loop
        muted
        playsInline
        poster="/images/hero-poster.jpg"
      >
        <source src="/videos/hero-loop.mp4" type="video/mp4" />
      </video>

      {/* Overlays */}
      <div className="absolute inset-0 bg-black/70" />
      <div className="absolute inset-0 bg-city-glow" />
      <div className="absolute inset-0 bg-grid-fade" />

      <div className="relative z-10 h-full mx-auto max-w-6xl px-5 sm:px-8 flex flex-col justify-center">
        <motion.div variants={fadeUp} initial="hidden" animate="show" custom={0}>
          <ServerStatus />
        </motion.div>

        <motion.h1
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={1}
          className="mt-6 font-display font-700 text-white leading-[0.95] text-5xl sm:text-7xl lg:text-8xl tracking-tight"
        >
          THE CITY
          <br />
          <span className="text-neon-purple text-glow-purple">NEVER SLEEPS</span>
        </motion.h1>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={2}
          className="mt-6 max-w-xl text-haze text-base sm:text-lg"
        >
          Back To LA is a hardcore, character-driven GTA V roleplay server built on a fully
          custom Los Angeles map. Real consequences. Real economy. Real streets.
        </motion.p>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={3}
          className="mt-9 flex flex-wrap items-center gap-4"
        >
          <a
            href="fivem://connect/your-server-ip"
            className="inline-flex items-center rounded-full bg-neon-purple px-7 py-3.5 font-medium text-white shadow-neon hover:bg-neon-violet transition-all hover:scale-[1.03]"
          >
            Join Server
          </a>
          <Link
            href="/apply"
            className="inline-flex items-center rounded-full border border-white/15 px-7 py-3.5 font-medium text-white/90 hover:border-neon-purple/60 hover:text-white transition-colors"
          >
            Apply for Allowlist
          </Link>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-haze"
      >
        <span className="text-[11px] tracking-[0.2em] uppercase">Scroll</span>
        <span className="h-8 w-px bg-gradient-to-b from-neon-purple to-transparent" />
      </motion.div>
    </section>
  );
}
