'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

const services = [
  { number: '01', label: 'Feature Films',      detail: 'Narrative long-form storytelling'  },
  { number: '02', label: 'TV Commercials',     detail: '15s to 3-minute brand films'       },
  { number: '03', label: 'Fashion Films',      detail: 'Editorial & runway cinematography' },
  { number: '04', label: 'Music Videos',       detail: 'Concept to final cut'              },
  { number: '05', label: 'Documentaries',      detail: 'Observational & cinematic doc'     },
  { number: '06', label: 'Corporate Films',    detail: 'Institutional brand stories'       },
  { number: '07', label: 'Digital Ads',        detail: 'Short-form & social content'       },
  { number: '08', label: 'Creative Direction', detail: 'Visual language & pre-production'  },
]

// Initial rotateX tilt per card — straightens on scroll-in
const initTilts = [6, -5, 7, -4, 5, -6, 4, -5]

export default function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const yTitle = useTransform(scrollYProgress, [0, 1], ['30px', '-50px'])

  return (
    <section
      ref={sectionRef}
      id="services"
      className="relative bg-[#060f0d] py-36 px-6 overflow-hidden"
    >
      {/* Subtle gold grid texture */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(rgba(201,169,97,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(201,169,97,0.035) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
        }}
      />
      {/* Radial glow centre */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 80% 55% at 50% 45%, rgba(201,169,97,0.045) 0%, transparent 70%)',
        }}
      />

      <div className="max-w-6xl mx-auto relative">

        {/* ── Header with parallax ── */}
        <motion.div className="mb-20" style={{ y: yTitle }}>
          <p className="font-sans text-[10px] font-semibold tracking-[5px] uppercase text-[#c9a961] mb-5">
            06 — Services
          </p>
          <h2
            className="font-serif italic font-normal text-white leading-[1.08]"
            style={{ fontSize: 'clamp(2.4rem, 5vw, 4.5rem)' }}
          >
            Every format.
            <br />
            <em className="text-[#c9a961]">One eye.</em>
          </h2>
        </motion.div>

        {/* ── 3D card grid ── */}
        {/* bg-white/[0.06] on the wrapper shows through 1px gaps as dividers */}
        <div
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-[1px] bg-white/[0.06]"
          style={{ perspective: '1400px' }}
        >
          {services.map((service, i) => (
            <motion.div
              key={service.label}
              initial={{ opacity: 0, rotateX: initTilts[i], scale: 0.97 }}
              whileInView={{ opacity: 1, rotateX: 0, scale: 1 }}
              whileHover={{
                rotateX: -5,
                scale: 1.03,
                z: 50,
                transition: { duration: 0.22, ease: 'easeOut' },
              }}
              transition={{ duration: 0.75, delay: i * 0.065, ease: [0.25, 0.1, 0.25, 1] }}
              viewport={{ once: true, margin: '-40px' }}
              className="group relative bg-[#060f0d] p-8 cursor-default overflow-hidden"
            >
              {/* Gold shimmer on hover */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(135deg, rgba(201,169,97,0.07) 0%, transparent 55%)',
                }}
              />

              <p className="font-sans text-[9px] tracking-[3px] text-[#c9a961]/40 group-hover:text-[#c9a961]/90 mb-5 transition-colors duration-300 relative z-10">
                {service.number}
              </p>
              <h3 className="font-serif italic text-white/65 group-hover:text-white text-[1.1rem] leading-snug mb-3 transition-colors duration-300 relative z-10">
                {service.label}
              </h3>
              <p className="font-sans text-[9.5px] tracking-[0.3px] text-[#7a9688]/55 group-hover:text-[#7a9688] transition-colors duration-300 relative z-10">
                {service.detail}
              </p>

              {/* Gold sweep line */}
              <div className="absolute bottom-0 left-0 h-[1px] bg-gradient-to-r from-[#c9a961] to-transparent w-0 group-hover:w-full transition-all duration-700" />
            </motion.div>
          ))}
        </div>

        {/* ── Quote ── */}
        <motion.blockquote
          className="max-w-3xl mt-24"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9 }}
          viewport={{ once: true, margin: '-60px' }}
        >
          <div className="w-12 h-px bg-[#c9a961] mb-6" />
          <p className="font-serif italic text-[1.3rem] text-white/30 leading-[1.75]">
            &ldquo;Cinematography is not just about lighting a frame — it is about capturing
            emotion, atmosphere, and truth.&rdquo;
          </p>
          <footer className="font-sans text-[9px] font-semibold tracking-[4px] uppercase text-[#c9a961] mt-5">
            — Janaa DOP · 17 years behind the lens
          </footer>
        </motion.blockquote>
      </div>
    </section>
  )
}
