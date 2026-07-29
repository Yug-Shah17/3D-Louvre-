'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { SplitReveal } from '@/components/split-reveal'
import Magnetic from '@/components/magnetic'

const NAV_LINKS = [
  { label: 'Statues', href: '#collection' },
  { label: 'Paintings', href: '#collection' },
  { label: 'Visit', href: '#visit' },
  { label: 'FAQ', href: '/faq' },
]

export default function HeroOverlay() {
  const prefersReducedMotion = useReducedMotion()

  const rise = (delay: number) => ({
    initial: { opacity: 0, y: prefersReducedMotion ? 0 : 28 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 1, delay, ease: [0.22, 1, 0.36, 1] as const },
  })

  return (
    <div className="pointer-events-none relative z-10 flex min-h-screen flex-col">
      <motion.header
        {...rise(0.1)}
        className="pointer-events-auto flex items-center justify-between px-6 py-6 md:px-12 md:py-8"
      >
        <Magnetic>
          <a
            href="#"
            className="font-serif text-base tracking-[0.25em] text-foreground uppercase transition-colors hover:text-gold md:text-xl"
          >
            LOUVRE
          </a>
        </Magnetic>

        <nav className="flex items-center gap-4 sm:gap-7 md:gap-10">
          {NAV_LINKS.map((link) => (
            <Magnetic key={link.label}>
              <a
                href={link.href}
                className="group relative font-sans text-[0.65rem] tracking-[0.15em] text-foreground/80 uppercase transition-colors hover:text-foreground sm:text-xs sm:tracking-[0.18em] md:text-sm"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-gold transition-all duration-300 group-hover:w-full" />
              </a>
            </Magnetic>
          ))}
        </nav>
      </motion.header>

      {/* Main title pushed to the top */}
      <main className="flex flex-1 flex-col items-center justify-start pt-10 px-6 text-center">
        <SplitReveal
          as="h1"
          delay={0.35}
          className="hero-title font-serif leading-[0.95] text-balance"
        >
          <span className="block">The Louvre</span>
        </SplitReveal>
      </main>
    </div>
  )
}
