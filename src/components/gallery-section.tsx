'use client'

import { motion } from 'framer-motion'
import InfiniteGallery from '@/components/ui/3d-gallery-photography'

const cinematicImages = [
  { src: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=1200&q=80', alt: 'Cinema' },
  { src: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=1200&q=80', alt: 'Film production' },
  { src: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=1200&q=80', alt: 'Cinematography' },
  { src: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=1200&q=80', alt: 'Camera operator' },
  { src: 'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=1200&q=80', alt: 'Cinema hall' },
  { src: 'https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?w=1200&q=80', alt: 'Dramatic scene' },
  { src: '/dop-jana.jpeg',   alt: 'Janaa DOP on set' },
  { src: '/dop-jana-2.jpeg', alt: 'Janaa behind the camera' },
  { src: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=1200&q=80', alt: 'Film camera' },
  { src: 'https://images.unsplash.com/photo-1524712245354-2c4e5e7121c0?w=1200&q=80', alt: 'Vintage camera' },
  { src: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1200&q=80', alt: 'Commercial' },
  { src: 'https://images.unsplash.com/photo-1554151228-14d9def656e4?w=1200&q=80', alt: 'Portrait' },
]

export default function GallerySection() {
  return (
    <section
      id="gallery"
      className="relative bg-[#060f0d] h-screen overflow-hidden"
    >
      {/* 3D Gallery fills full section */}
      <InfiniteGallery
        images={cinematicImages}
        speed={0.95}
        visibleCount={12}
        className="absolute inset-0 w-full h-full"
        fadeSettings={{
          fadeIn:  { start: 0.05, end: 0.22 },
          fadeOut: { start: 0.42, end: 0.46 },
        }}
        blurSettings={{
          blurIn:  { start: 0.0,  end: 0.12 },
          blurOut: { start: 0.42, end: 0.46 },
          maxBlur: 7.5,
        }}
      />

      {/* Top gradient — bleeds from hero */}
      <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-[#060f0d] to-transparent z-10 pointer-events-none" />

      {/* Section label — bottom left */}
      <motion.div
        className="absolute bottom-14 left-12 z-20 pointer-events-none"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <p className="font-sans text-[10px] font-medium tracking-[5px] uppercase text-[#c9a961] mb-2">
          02 — Portfolio
        </p>
        <h2
          className="font-serif italic text-white leading-[1.05]"
          style={{ fontSize: 'clamp(2.2rem, 5vw, 4.2rem)' }}
        >
          17 years of<br />cinematic work.
        </h2>
      </motion.div>

      {/* Usage hint — bottom right */}
      <div className="absolute bottom-14 right-12 z-20 pointer-events-none">
        <p className="font-sans text-[9px] tracking-[2.5px] uppercase text-white/20">
          ↑ ↓ Scroll to fly through frames
        </p>
        <p className="font-sans text-[9px] tracking-[2.5px] uppercase text-white/14 mt-1">
          Auto-play resumes after 3s
        </p>
      </div>

      {/* Frame counter */}
      <div className="absolute top-6 right-12 z-20 font-sans text-[9px] tracking-[2.5px] text-white/14 pointer-events-none select-none">
        02 / 07
      </div>

      {/* Bottom fade into white About section */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent z-10 pointer-events-none" />
    </section>
  )
}
