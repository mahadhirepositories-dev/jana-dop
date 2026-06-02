'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

const films = [
  {
    title: 'Agni Devi',
    meta:  '2019 · Tamil',
    badge: 'Released',
    badgeColor: 'text-[#c9a961] border-[#c9a961]/40',
    img:   'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=600&h=900&fit=crop&q=80',
  },
  {
    title: 'Missing',
    meta:  '2021 · Telugu',
    badge: 'Released',
    badgeColor: 'text-[#c9a961] border-[#c9a961]/40',
    img:   'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=600&h=900&fit=crop&q=80',
  },
  {
    title: 'Kakitha Padavulu',
    meta:  'Upcoming',
    badge: 'Yet to Release',
    badgeColor: 'text-amber-500 border-amber-500/40',
    img:   'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=600&h=900&fit=crop&q=80',
  },
]

const associateFilms = [
  'Renigunta',
  'Muppozhudhum Un Karpanaigal',
  'Vettai Mannan (dir. Nelson)',
  'Achcham Yenbadhu Madamaiyada (dir. Gautham Vasudev Menon)',
  'Madhu Banana Kadai',
]

const cardVariants = {
  hidden: { opacity: 0, y: 48, scale: 0.97 },
  show:   { opacity: 1, y: 0,  scale: 1,    transition: { duration: 0.85 } },
}

export default function FilmsSection() {
  return (
    <section id="films" className="bg-white py-32 px-6 border-t border-[#e8ede9]">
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
            04 — Feature Films
          </p>
          <h2
            className="font-serif italic font-normal text-[#0d1f15] leading-[1.08]"
            style={{ fontSize: 'clamp(2.4rem, 5vw, 4.5rem)' }}
          >
            Stories that stayed.
          </h2>
          <p className="font-sans font-light text-[14px] text-[#4a6055] mt-4 max-w-lg leading-relaxed">
            Director of Photography — Feature Films
          </p>
        </motion.div>

        {/* ── Film grid ── */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          transition={{ staggerChildren: 0.14 }}
        >
          {films.map((film) => (
            <motion.div
              key={film.title}
              variants={cardVariants}
              className="group relative overflow-hidden"
            >
              <Image
                src={film.img}
                alt={film.title}
                width={400}
                height={580}
                className="w-full h-[380px] object-cover object-center transition-all duration-700 group-hover:scale-105"
                style={{ filter: 'grayscale(12%) brightness(0.65) contrast(1.15)' }}
              />
              {/* Hover: color reveal */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/0 transition-all duration-500" />
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.2) 50%, transparent 100%)' }}
              />
              {/* Always-visible info */}
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 via-black/20 to-transparent">
                <p className="font-serif italic text-[1.15rem] text-white tracking-wide">{film.title}</p>
                <p className="font-sans text-[9px] tracking-[2.5px] uppercase text-[#c9a961] mt-1.5">{film.meta}</p>
                <span className={`inline-block mt-2 px-2 py-0.5 border font-sans text-[8px] tracking-[1.5px] uppercase ${film.badgeColor}`}>
                  {film.badge}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* ── Associate credits ── */}
        <motion.div
          className="pt-8 border-t border-[#e8ede9]"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75 }}
          viewport={{ once: true, margin: '-60px' }}
        >
          <p className="font-sans text-[9px] font-semibold tracking-[3px] uppercase text-[#8aad9a] mb-5">
            Associate / Assistant DOP · 10+ Films
          </p>
          <div className="flex flex-wrap gap-x-6 gap-y-3">
            {associateFilms.map((f) => (
              <span
                key={f}
                className="font-sans font-light text-[13px] text-[#4a6055] pl-4 border-l border-[#c9a961]/35"
              >
                {f}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
