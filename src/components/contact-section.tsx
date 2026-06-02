'use client'

import { motion } from 'framer-motion'

const contactItems = [
  { icon: '✉',  label: 'Email',    value: 'your.email@example.com' },
  { icon: '📞', label: 'Phone',    value: '+91 XXXXXXXXXX' },
  { icon: '📍', label: 'Based in', value: 'Chennai, India' },
  { icon: '📷', label: 'Instagram', value: '@yourhandle' },
]

const stagger = {
  hidden: {},
  show:   { transition: { staggerChildren: 0.1 } },
}
const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.75 } },
}

export default function ContactSection() {
  return (
    <section id="contact" className="bg-[#060f0d] py-32 px-6">
      <div className="max-w-2xl mx-auto text-center">

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
        >
          <motion.p
            variants={fadeUp}
            className="font-sans text-[10px] font-semibold tracking-[5px] uppercase text-[#c9a961] mb-5"
          >
            07 — Contact
          </motion.p>

          <motion.div variants={fadeUp} className="flex justify-center mb-6">
            <div className="w-10 h-px bg-[#c9a961] opacity-50" />
          </motion.div>

          <motion.h2
            variants={fadeUp}
            className="font-serif italic font-normal text-white leading-[1.08] mb-5"
            style={{ fontSize: 'clamp(2.4rem, 5vw, 4.2rem)' }}
          >
            Let&apos;s make something
            <br />
            worth watching.
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="font-sans font-light text-[14px] text-[#7a9688] leading-relaxed mb-14 max-w-md mx-auto"
          >
            If you have a vision that deserves cinematic treatment — I&apos;d like to hear it.
            Available for projects across India and internationally.
          </motion.p>

          {/* Contact grid */}
          <motion.div
            variants={fadeUp}
            className="grid grid-cols-2 gap-2 mb-8"
          >
            {contactItems.map(({ icon, label, value }) => (
              <div
                key={label}
                className="border border-white/6 bg-white/[0.022] p-5 text-center hover:border-[#c9a961]/30 transition-colors duration-300"
              >
                <span className="text-[0.95rem] text-[#c9a961] block mb-2">{icon}</span>
                <p className="font-sans text-[8px] font-semibold tracking-[3.5px] uppercase text-[#c9a961] mb-1.5">
                  {label}
                </p>
                <p className="font-sans font-light text-[12px] text-[#7a9688]">{value}</p>
              </div>
            ))}
          </motion.div>

          {/* Social buttons */}
          <motion.div variants={fadeUp} className="flex gap-2.5 justify-center">
            {[
              { icon: '✉', label: 'Email' },
              { icon: '📷', label: 'Instagram' },
              { icon: 'in', label: 'LinkedIn' },
              { icon: '▶', label: 'YouTube' },
            ].map(({ icon, label }) => (
              <button
                key={label}
                aria-label={label}
                className="w-10 h-10 border border-white/6 rounded-full flex items-center justify-center text-[0.6rem] text-[#2a4030] hover:border-[#c9a961] hover:text-[#c9a961] transition-all duration-300"
              >
                {icon}
              </button>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
