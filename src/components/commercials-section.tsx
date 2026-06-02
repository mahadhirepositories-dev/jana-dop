'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

const brands = [
  { name: 'Casa Grand',           type: 'Real Estate', img: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=500&h=380&fit=crop&q=80' },
  { name: "Ananya's Nana Nani",   type: 'Lifestyle',   img: 'https://images.unsplash.com/photo-1554151228-14d9def656e4?w=500&h=380&fit=crop&q=80' },
  { name: 'Lakshmi Ceramics',     type: 'Home & Decor', img: 'https://images.unsplash.com/photo-1493106641515-5c84bcd69dfc?w=500&h=380&fit=crop&q=80' },
  { name: 'Anantha Senior Living', type: 'Healthcare', img: 'https://images.unsplash.com/photo-1576765974257-f71c86cfc680?w=500&h=380&fit=crop&q=80' },
  { name: 'Kalaiyan Goli Soda',   type: 'FMCG',        img: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=500&h=380&fit=crop&q=80' },
  { name: 'Gopuram Chits',        type: 'Finance',     img: 'https://images.unsplash.com/photo-1618044619888-009e412ff12a?w=500&h=380&fit=crop&q=80' },
]

export default function CommercialsSection() {
  return (
    <section id="brands" className="bg-[#060f0d] py-32 px-6">
      <div className="max-w-6xl mx-auto">

        {/* ── Header ── */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: '-80px' }}
        >
          <p className="font-sans text-[10px] font-semibold tracking-[5px] uppercase text-[#c9a961] mb-5">
            05 — Commercial Work
          </p>
          <h2
            className="font-serif italic font-normal text-white leading-[1.08]"
            style={{ fontSize: 'clamp(2.4rem, 5vw, 4.5rem)' }}
          >
            Brand vision.
            <br />
            Cinematic execution.
          </h2>
          <p className="font-sans font-light text-[14px] text-[#7a9688] mt-4 max-w-lg leading-relaxed">
            50+ campaigns across real estate, lifestyle, FMCG, healthcare, finance, and retail.
          </p>
        </motion.div>

        {/* ── Brand grid ── */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-3 gap-3"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          transition={{ staggerChildren: 0.09 }}
        >
          {brands.map((brand) => (
            <motion.div
              key={brand.name}
              variants={{
                hidden: { opacity: 0, scale: 0.96 },
                show:   { opacity: 1, scale: 1, transition: { duration: 0.7 } },
              }}
              className="group relative overflow-hidden"
            >
              <Image
                src={brand.img}
                alt={brand.name}
                width={400}
                height={280}
                className="w-full h-44 object-cover transition-all duration-600"
                style={{ filter: 'brightness(0.22) saturate(0.35) grayscale(0.2)' }}
              />
              {/* Hover reveal */}
              <div className="absolute inset-0 transition-all duration-500 group-hover:[filter:brightness(0.5)_saturate(0.7)]" />

              <div className="absolute inset-0 flex flex-col items-center justify-center border border-[#c9a961]/06 group-hover:border-[#c9a961]/20 transition-colors duration-500">
                <p className="font-serif italic text-[0.92rem] text-white/88 tracking-wide text-center px-4">
                  {brand.name}
                </p>
                <p className="font-sans text-[9px] tracking-[2.5px] uppercase text-[#c9a961] mt-1.5">
                  {brand.type}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* ── Industry tags ── */}
        <motion.p
          className="mt-8 pt-6 border-t border-white/5 font-sans text-[9px] tracking-[2px] uppercase text-[#2e4838] text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
        >
          Also: NGO Documentaries · Sports · Dance & Culture · Tsunami Relief · Social Awareness · International Subjects · 5 Music Videos
        </motion.p>
      </div>
    </section>
  )
}
