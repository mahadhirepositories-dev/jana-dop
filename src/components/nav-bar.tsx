'use client'

import { useEffect, useState } from 'react'
import { motion, useScroll, useMotionValueEvent } from 'framer-motion'
import Image from 'next/image'

const links = [
  { label: 'Gallery',   href: '#gallery'  },
  { label: 'About',     href: '#about'    },
  { label: 'Films',     href: '#films'    },
  { label: 'Brands',    href: '#brands'   },
  { label: 'Services',  href: '#services' },
  { label: 'Contact',   href: '#contact'  },
]

export default function NavBar() {
  const { scrollY } = useScroll()
  const [scrolled, setScrolled] = useState(false)
  // Track whether we're over a white section
  const [overWhite, setOverWhite] = useState(false)

  useMotionValueEvent(scrollY, 'change', (y) => {
    setScrolled(y > 60)
  })

  // Detect white sections via section background
  useEffect(() => {
    const whiteSections = ['about', 'films', 'services']

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = (entry.target as HTMLElement).id
            setOverWhite(whiteSections.includes(id))
          }
        })
      },
      { threshold: 0.5 }
    )

    whiteSections.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    const darkSections = ['hero', 'gallery', 'brands', 'contact']
    darkSections.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  const textColor   = overWhite ? 'text-[#0d1f15]'        : 'text-white'
  const linkColor   = overWhite ? 'text-[#0d1f15]/50 hover:text-[#0d1f15]' : 'text-white/40 hover:text-white'
  const bgScrolled  = overWhite ? 'bg-white/95 shadow-sm shadow-black/6'     : 'bg-[#060f0d]/95 shadow-lg shadow-black/30'

  return (
    <motion.nav
      className={`fixed top-0 left-0 right-0 z-[500] flex items-center justify-between px-12 transition-all duration-500 ${
        scrolled
          ? `${bgScrolled} backdrop-blur-md py-4`
          : 'bg-transparent py-6'
      }`}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0,   opacity: 1  }}
      transition={{ duration: 0.9, delay: 1.2 }}
    >
      <a href="#hero">
        <Image
          src="/logo-dark.svg"
          alt="Janaa DOP"
          width={140}
          height={40}
          className={`h-9 w-auto transition-all duration-500 ${
            overWhite ? 'invert brightness-[0.25]' : ''
          }`}
        />
      </a>

      <ul className="hidden md:flex items-center gap-8">
        {links.map(({ label, href }) => (
          <li key={label}>
            <a
              href={href}
              className={`font-sans text-[10px] font-medium tracking-[2.5px] uppercase transition-colors duration-300 ${linkColor}`}
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </motion.nav>
  )
}
