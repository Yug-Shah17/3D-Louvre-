'use client'

import { useEffect, useState, type MouseEvent, type ReactNode } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

type MagneticProps = {
  children: ReactNode
  className?: string
  strength?: number
}

export default function Magnetic({
  children,
  className = 'inline-flex',
  strength = 10,
}: MagneticProps) {
  const [enabled, setEnabled] = useState(false)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 300, damping: 18, mass: 0.35 })
  const springY = useSpring(y, { stiffness: 300, damping: 18, mass: 0.35 })

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)')
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

    const update = () => {
      const nextEnabled = finePointer.matches && !reducedMotion.matches
      setEnabled(nextEnabled)
      if (!nextEnabled) {
        x.set(0)
        y.set(0)
      }
    }

    update()
    finePointer.addEventListener('change', update)
    reducedMotion.addEventListener('change', update)

    return () => {
      finePointer.removeEventListener('change', update)
      reducedMotion.removeEventListener('change', update)
    }
  }, [x, y])

  const handleMouseMove = (event: MouseEvent<HTMLSpanElement>) => {
    if (!enabled) return

    const bounds = event.currentTarget.getBoundingClientRect()
    const halfWidth = Math.max(bounds.width / 2, 1)
    const halfHeight = Math.max(bounds.height / 2, 1)
    const relativeX = (event.clientX - (bounds.left + halfWidth)) / halfWidth
    const relativeY = (event.clientY - (bounds.top + halfHeight)) / halfHeight

    x.set(Math.max(-1, Math.min(1, relativeX)) * strength)
    y.set(Math.max(-1, Math.min(1, relativeY)) * strength)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.span
      className={className}
      style={{ x: springX, y: springY, willChange: 'transform' }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {children}
    </motion.span>
  )
}
