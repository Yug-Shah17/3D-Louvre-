'use client'

import { useEffect, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useSpring,
  useTransform,
} from 'framer-motion'
import { useProgress } from '@react-three/drei'

const PRELOADER_KEY = 'louvre-preloader-complete'

export default function Preloader({
  waitForAssets = true,
}: {
  waitForAssets?: boolean
}) {
  const { active, progress } = useProgress()
  const [loading, setLoading] = useState(true)
  const [displayedProgress, setDisplayedProgress] = useState(0)
  const progressTarget = useMotionValue(0)
  const smoothProgress = useSpring(progressTarget, {
    stiffness: 95,
    damping: 22,
    mass: 0.45,
  })
  const barScale = useTransform(smoothProgress, [0, 100], [0, 1])

  const finish = () => {
    sessionStorage.setItem(PRELOADER_KEY, 'true')
    setLoading(false)
  }

  useMotionValueEvent(smoothProgress, 'change', (latest) => {
    const next = Math.min(100, Math.max(0, Math.round(latest)))
    setDisplayedProgress((current) => Math.max(current, next))
  })

  useEffect(() => {
    if (sessionStorage.getItem(PRELOADER_KEY) === 'true') {
      setLoading(false)
      return
    }

    progressTarget.set(waitForAssets ? progress : 100)
  }, [progress, progressTarget, waitForAssets])

  useEffect(() => {
    if (!loading) return

    if (!waitForAssets) {
      const timer = window.setTimeout(finish, 1050)
      return () => window.clearTimeout(timer)
    }

    if (!active && progress >= 99.5) {
      progressTarget.set(100)
      const timer = window.setTimeout(finish, 650)
      return () => window.clearTimeout(timer)
    }
  }, [active, loading, progress, progressTarget, waitForAssets])

  return (
    <AnimatePresence>
      {loading ? (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[99] flex flex-col items-center justify-center bg-[#0a0a0a]"
        >
          <div className="flex w-56 flex-col items-center">
            <span className="font-serif text-sm tracking-[0.4em] text-gold/60 uppercase italic">
              Welcome To The Louvre
            </span>

            <div className="mt-9 flex w-full items-end justify-between">
              <span className="font-sans text-[0.58rem] tracking-[0.22em] text-foreground/35 uppercase">
                Loading collection
              </span>
              <span
                className="font-serif text-3xl tabular-nums text-gold"
                aria-live="polite"
              >
                {String(displayedProgress).padStart(2, '0')}
                <span className="ml-1 font-sans text-[0.6rem] text-gold/45">%</span>
              </span>
            </div>

            <div className="relative mt-4 h-px w-full overflow-hidden bg-gold/20">
              <motion.div
                className="absolute inset-0 origin-left bg-gold"
                style={{ scaleX: barScale }}
              />
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
