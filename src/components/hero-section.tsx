'use client'

import { motion } from 'framer-motion'

const YT_ID = 'QHMehcYDOwY'

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.18, delayChildren: 0.4 } },
}

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.9 } },
}

const fadeIn = {
  hidden: { opacity: 0 },
  show:   { opacity: 1, transition: { duration: 1.2 } },
}

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative w-full h-screen overflow-hidden bg-[#060f0d]"
    >
      {/* ── YouTube Background ── */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <iframe
          src={`https://www.youtube.com/embed/${YT_ID}?autoplay=1&mute=1&loop=1&playlist=${YT_ID}&controls=0&showinfo=0&rel=0&playsinline=1&iv_load_policy=3&disablekb=1&modestbranding=1`}
          allow="autoplay; encrypted-media"
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 border-0 pointer-events-none"
          style={{
            width:     'max(100vw, 177.78vh)',
            height:    'max(100vh, 56.25vw)',
          }}
          title="Janaa DOP Showreel"
        />
      </div>

      {/* ── Cinematic overlays ── */}
      {/* Deep emerald tint */}
      <div className="absolute inset-0 z-[1] bg-[#060f0d]/55" />
      {/* Vignette */}
      <div
        className="absolute inset-0 z-[2] pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at center, transparent 30%, rgba(6,15,13,0.7) 100%)',
        }}
      />
      {/* Bottom fade into next section */}
      <div className="absolute bottom-0 left-0 right-0 h-48 z-[2] bg-gradient-to-t from-[#060f0d] to-transparent pointer-events-none" />

      {/* ── Hero copy ── */}
      <motion.div
        className="absolute inset-0 z-10 flex flex-col items-center justify-center text-center px-6 pointer-events-none select-none"
        variants={stagger}
        initial="hidden"
        animate="show"
      >
        <motion.p
          variants={fadeUp}
          className="font-sans text-[10px] font-medium tracking-[6px] uppercase text-[#c9a961] mb-5"
        >
          Director of Photography
        </motion.p>

        <motion.h1
          variants={fadeUp}
          className="font-serif italic font-normal text-white leading-[0.92]"
          style={{
            fontSize:      'clamp(4.5rem, 13vw, 10.5rem)',
            letterSpacing: '0.06em',
            textShadow:    '0 0 120px rgba(201,169,97,0.18)',
          }}
        >
          Janaa
        </motion.h1>

        <motion.p
          variants={fadeUp}
          className="font-serif italic text-white/32 mt-5 max-w-sm leading-relaxed"
          style={{ fontSize: 'clamp(0.85rem, 1.4vw, 1.05rem)' }}
        >
          &ldquo;Every frame I shoot is a decision.
          <br />
          Every decision is intentional.&rdquo;
        </motion.p>

        <motion.div variants={fadeUp} className="mt-9 flex items-center gap-5">
          <a
            href="#gallery"
            className="pointer-events-auto font-sans text-[10px] font-medium tracking-[4px] uppercase text-[#c9a961] border border-[#c9a961]/45 px-10 py-3 hover:bg-[#c9a961]/10 transition-colors duration-300"
          >
            Explore Work
          </a>
          <a
            href="#about"
            className="pointer-events-auto font-sans text-[10px] font-medium tracking-[4px] uppercase text-white/40 hover:text-white/70 transition-colors duration-300"
          >
            About
          </a>
        </motion.div>
      </motion.div>

      {/* ── Scroll cue ── */}
      <motion.div
        className="absolute bottom-7 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
        variants={fadeIn}
        initial="hidden"
        animate="show"
      >
        <span className="font-sans text-[9px] tracking-[4px] uppercase text-white/18">
          Scroll
        </span>
        <div className="w-px h-10 bg-gradient-to-b from-[#c9a961] to-transparent animate-breathe" />
      </motion.div>

      {/* ── Frame counter (cinematic UI) ── */}
      <div className="absolute top-6 right-12 z-10 font-sans text-[9px] tracking-[2.5px] text-white/14 select-none">
        01 / 07
      </div>
    </section>
  )
}
