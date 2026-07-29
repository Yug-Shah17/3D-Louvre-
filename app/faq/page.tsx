'use client'

import { useId, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import SmoothScroll from '@/components/smooth-scroll'
import GrainOverlay from '@/components/grain-overlay'
import Magnetic from '@/components/magnetic'
import Preloader from '@/components/preloader'
import { Footer } from '@/components/footer'
import { SplitReveal } from '@/components/split-reveal'

const FAQS = [
  {
    question: 'What is the museum ticket policy?',
    answer:
      'Tickets are valid only for the selected date, time slot, and number of visitors. Please arrive at least 15 minutes before your scheduled entry. Tickets are non-refundable, but the visit date may be changed up to 24 hours beforehand, subject to availability. Visitors may be asked to present their booking confirmation and valid identification.',
  },
  {
    question: 'What are the opening hours?',
    answer:
      'The museum is open daily from 9:00 AM to 6:00 PM, with extended evening hours on selected days. Last admission is one hour before closing. Opening hours may change on public holidays or during special events, so visitors are advised to check the latest schedule before arriving.',
  },
  {
    question: 'Is the museum accessible?',
    answer:
      'Yes. Step-free entrances, lifts, and accessible restrooms are available throughout the museum. Wheelchairs may be borrowed free of charge, subject to availability. Visitors requiring additional assistance are encouraged to contact the museum before their visit.',
  },
  {
    question: 'Can I take photographs inside?',
    answer:
      'Personal photography is permitted in most galleries. Flash photography, tripods, selfie sticks, and professional filming equipment are not allowed. Certain temporary exhibitions or individual artworks may have additional restrictions, which will be clearly displayed.',
  },
  {
    question: 'How do group bookings work?',
    answer:
      'Groups should reserve their visit in advance to ensure entry at the preferred time. Large groups may be divided into smaller sections and may require an approved guide or group coordinator. Special arrangements are available for schools, educational institutions, and private guided visits.',
  },
]

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)
  const prefersReducedMotion = useReducedMotion()
  const ids = useId()

  return (
    <SmoothScroll>
      <Preloader waitForAssets={false} />
      <div className="relative min-h-screen bg-background text-foreground">
        <GrainOverlay />

        <motion.header
          initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 1,
            delay: 0.1,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="relative z-10 flex items-center justify-between px-6 py-6 md:px-12 md:py-8"
        >
          <Magnetic>
            <a
              href="/"
              className="font-serif text-base tracking-[0.25em] text-foreground uppercase transition-colors hover:text-gold md:text-xl"
            >
              LOUVRE
            </a>
          </Magnetic>
          <nav className="flex items-center gap-5 sm:gap-8">
            <Magnetic>
              <a
                href="/#collection"
                className="group relative font-sans text-[0.65rem] tracking-[0.15em] text-foreground/80 uppercase transition-colors hover:text-foreground sm:text-xs"
              >
                Collection
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-gold transition-all duration-300 group-hover:w-full" />
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href="/#visit"
                className="group relative font-sans text-[0.65rem] tracking-[0.15em] text-foreground/80 uppercase transition-colors hover:text-foreground sm:text-xs"
              >
                Visit
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-gold transition-all duration-300 group-hover:w-full" />
              </a>
            </Magnetic>
          </nav>
        </motion.header>

        <main className="relative z-10 mx-auto max-w-5xl px-6 pt-20 pb-32 md:px-12 md:pt-28 md:pb-44">
          <div className="mb-20 text-center md:mb-28">
            <p className="mb-7 font-sans text-[0.65rem] tracking-[0.3em] text-gold/60 uppercase">
              Visitor Information
            </p>
            <SplitReveal
              as="h1"
              delay={0.2}
              className="font-serif text-6xl leading-[0.95] text-foreground text-balance md:text-8xl"
            >
              Frequently Asked Questions
            </SplitReveal>
            <p className="mx-auto mt-8 max-w-xl font-sans text-sm leading-relaxed text-foreground/50">
              Essential details for planning your passage through the museum.
            </p>
          </div>

          <div className="gold-hairline" aria-hidden="true" />

          <div>
            {FAQS.map((faq, index) => {
              const open = openIndex === index
              const buttonId = `${ids}-faq-button-${index}`
              const panelId = `${ids}-faq-panel-${index}`

              return (
                <article
                  key={faq.question}
                  className="border-b border-gold/20"
                >
                  <h2>
                    <Magnetic className="block w-full" strength={8}>
                      <button
                        id={buttonId}
                        type="button"
                        aria-expanded={open}
                        aria-controls={panelId}
                        onClick={() => setOpenIndex(open ? null : index)}
                        className="group flex w-full items-center justify-between gap-8 py-8 text-left focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none md:py-10"
                      >
                        <span className="flex items-baseline gap-5 md:gap-8">
                          <span className="font-serif text-sm text-gold/50">
                            {String(index + 1).padStart(2, '0')}
                          </span>
                          <span className="font-serif text-2xl leading-tight text-foreground transition-colors group-hover:text-gold md:text-3xl">
                            {faq.question}
                          </span>
                        </span>
                        <motion.span
                          animate={{ rotate: open ? 180 : 0 }}
                          transition={{
                            duration: 0.35,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/30 text-gold"
                        >
                          <ChevronDown className="h-4 w-4" aria-hidden="true" />
                        </motion.span>
                      </button>
                    </Magnetic>
                  </h2>

                  <AnimatePresence initial={false}>
                    {open ? (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{
                          duration: prefersReducedMotion ? 0 : 0.45,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-2xl px-10 pb-9 font-sans text-sm leading-[1.9] text-foreground/55 md:px-[4.25rem] md:pb-11">
                          {faq.answer}
                        </p>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </article>
              )
            })}
          </div>
        </main>

        <Footer />
      </div>
    </SmoothScroll>
  )
}
