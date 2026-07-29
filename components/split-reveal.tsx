'use client'

import { createElement, useRef, type ElementType, type ReactNode } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { SplitText } from 'gsap/SplitText'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(useGSAP, SplitText, ScrollTrigger)

type SplitRevealProps = {
  as?: ElementType
  className?: string
  children: ReactNode
  /** Trigger on scroll into view instead of on mount. */
  scroll?: boolean
  delay?: number
}

/**
 * Splits its text content into words and reveals them with a staggered rise.
 * Used for the hero heading (on load) and section titles (on scroll).
 * Respects prefers-reduced-motion.
 */
export function SplitReveal({
  as,
  className,
  children,
  scroll = false,
  delay = 0,
}: SplitRevealProps) {
  const ref = useRef<HTMLElement>(null)
  const Tag = as ?? 'h2'

  useGSAP(
    () => {
      if (!ref.current) return
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

      const split = new SplitText(ref.current, {
        type: 'words',
        wordsClass: 'split-word',
      })

      if (reduce) {
        gsap.set(split.words, { opacity: 1, yPercent: 0 })
        return () => split.revert()
      }

      gsap.set(split.words, { yPercent: 120, opacity: 0 })
      const tween = gsap.to(split.words, {
        yPercent: 0,
        opacity: 1,
        duration: 1,
        ease: 'power3.out',
        stagger: 0.1,
        delay,
        scrollTrigger: scroll
          ? { trigger: ref.current, start: 'top 82%', once: true }
          : undefined,
      })

      return () => {
        tween.kill()
        split.revert()
      }
    },
    { scope: ref, dependencies: [] },
  )

  return createElement(Tag, { ref, className }, children)
}
