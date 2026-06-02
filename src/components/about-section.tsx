'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

const fadeUp = {
  hidden: { opacity: 0, y: 36 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.85 } },
}

const stagger = {
  hidden: {},
  show:   { transition: { staggerChildren: 0.12 } },
}

export default function AboutSection() {
  return (
    <section id="about" className="bg-white py-32 px-6">
      <div className="max-w-6xl mx-auto">

        {/* ── Section header ── */}
        <motion.div
          className="mb-20"
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
        >
          <motion.p
            variants={fadeUp}
            className="font-sans text-[10px] font-semibold tracking-[5px] uppercase text-[#c9a961] mb-5"
          >
            03 — About
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="font-serif italic font-normal text-[#0d1f15] leading-[1.08] max-w-3xl"
            style={{ fontSize: 'clamp(2.6rem, 5.5vw, 5rem)' }}
          >
            I don&apos;t just shoot scenes.
            <br />
            <em>I build worlds.</em>
          </motion.h2>
        </motion.div>

        {/* ── Two-col grid ── */}
        <div className="grid md:grid-cols-[1fr_1.1fr] gap-20 items-start">

          {/* Text col */}
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-80px' }}
            className="flex flex-col gap-6"
          >
            <motion.p
              variants={fadeUp}
              className="font-sans font-light text-[15px] text-[#4a6055] leading-[2]"
            >
              17 years behind cinema cameras — on feature film sets, commercial stages, and
              locations across India and beyond. I&apos;ve chased the 5am light on a beach set,
              held a shot three seconds longer than anyone expected, and found the angle
              nobody else saw.
            </motion.p>
            <motion.p
              variants={fadeUp}
              className="font-sans font-light text-[15px] text-[#4a6055] leading-[2]"
            >
              Great cinematography isn&apos;t about the equipment. It&apos;s about what you
              feel when the scene cuts to silence.
            </motion.p>

            {/* Credentials */}
            <motion.ul variants={fadeUp} className="space-y-2 mt-2">
              {[
                'Feature Films — Tamil & Telugu Cinema',
                'Television Commercials — 50+ Brands',
                'International Documentaries — 10+ Projects',
                'Music Videos & Digital Content',
                'Associate DOP on Nelson & Gautham Menon productions',
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 font-sans font-light text-[13px] text-[#4a6055]"
                >
                  <span className="mt-[6px] w-4 h-px bg-[#c9a961] flex-shrink-0" />
                  {item}
                </li>
              ))}
            </motion.ul>

            {/* Stats */}
            <motion.div
              variants={fadeUp}
              className="flex gap-10 pt-8 mt-4 border-t border-[#e8ede9]"
            >
              {[
                { num: '17+', label: 'Years' },
                { num: '50+', label: 'Brands' },
                { num: '30+', label: 'Projects' },
              ].map(({ num, label }) => (
                <div key={label}>
                  <p className="font-serif italic text-[2.8rem] text-[#c9a961] leading-none">
                    {num}
                  </p>
                  <p className="font-sans text-[9px] font-semibold tracking-[3px] uppercase text-[#8aad9a] mt-2">
                    {label}
                  </p>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Photo col */}
          <motion.div
            className="relative mt-8 md:mt-0"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.1 }}
            viewport={{ once: true, margin: '-80px' }}
          >
            <Image
              src="/dop-jana.jpeg"
              alt="Janaa DOP on set"
              width={640}
              height={760}
              className="w-full h-[500px] object-cover object-top contrast-[1.1] brightness-[0.9]"
              style={{ filter: 'grayscale(8%) contrast(1.1) brightness(0.88)' }}
            />
            {/* Offset secondary photo */}
            <Image
              src="/dop-jana-2.jpeg"
              alt="Janaa behind the camera"
              width={300}
              height={380}
              className="absolute -bottom-8 -left-8 w-[44%] h-[50%] object-cover contrast-[1.12] shadow-2xl border-2 border-white"
              style={{ filter: 'grayscale(100%) contrast(1.12)' }}
            />
            {/* Gold accent line */}
            <div className="absolute top-0 right-0 w-[2px] h-20 bg-[#c9a961]" />
          </motion.div>
        </div>
      </div>

      {/* Section counter */}
      <div className="absolute right-12 font-sans text-[9px] tracking-[2.5px] text-[#0d1f15]/14 select-none pointer-events-none hidden md:block" style={{ top: 'auto' }}>
        03 / 07
      </div>
    </section>
  )
}
