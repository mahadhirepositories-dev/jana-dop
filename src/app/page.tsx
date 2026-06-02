import Image from 'next/image'
import NavBar from '@/components/nav-bar'
import HeroSection from '@/components/hero-section'
import GallerySection from '@/components/gallery-section'
import AboutSection from '@/components/about-section'
import FilmsSection from '@/components/films-section'
import CommercialsSection from '@/components/commercials-section'
import ServicesSection from '@/components/services-section'
import ContactSection from '@/components/contact-section'

export default function Home() {
  return (
    <main>
      <NavBar />

      {/* 01 — YouTube Showreel Hero */}
      <HeroSection />

      {/* 02 — 3D Infinite Gallery */}
      <GallerySection />

      {/* 03 — About (WHITE — Medusa editorial) */}
      <AboutSection />

      {/* 04 — Feature Films (WHITE — editorial grid) */}
      <FilmsSection />

      {/* 05 — Commercial Work (DARK) */}
      <CommercialsSection />

      {/* 06 — Services (WHITE) */}
      <ServicesSection />

      {/* 07 — Contact (DARK) */}
      <ContactSection />

      <footer className="bg-[#060f0d] border-t border-white/5 py-10 px-12">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
          <Image
            src="/logo-dark.svg"
            alt="Janaa DOP"
            width={110}
            height={32}
            className="h-8 w-auto opacity-70"
          />
          <p className="font-sans text-[10px] tracking-[3px] text-white/25 uppercase text-center">
            © 2026 Janaa DOP · All Rights Reserved ·{' '}
            <a
              href="https://mahadhi.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#c9a961] transition-colors"
            >
              Powered by Mahadhi
            </a>
          </p>
        </div>
      </footer>
    </main>
  )
}
