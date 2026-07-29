'use client'

import { useRef, useState, useCallback } from 'react'
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  AnimatePresence,
  type MotionValue,
} from 'framer-motion'

type Artifact = {
  index: string
  title: string
  origin: string
  body: string
  imageUrl?: string
}

const SEGMENT_VH = 95

// A full-black flash that fires between paintings — the "blink" moment
function TransitionFlash({
  scrollYProgress,
  total,
}: {
  scrollYProgress: MotionValue<number>
  total: number
}) {
  // Build keyframes: spike to 1 at each boundary between paintings, 0 otherwise
  const inputRange: number[] = []
  const outputRange: number[] = []

  for (let i = 0; i <= total; i++) {
    const boundary = i / total
    // Just before boundary
    if (i > 0) {
      inputRange.push(boundary - 0.012 / total)
      outputRange.push(0)
    }
    // At boundary — full flash
    inputRange.push(boundary)
    outputRange.push(i === 0 || i === total ? 0 : 1)
    // Just after boundary
    if (i < total) {
      inputRange.push(boundary + 0.012 / total)
      outputRange.push(0)
    }
  }

  const flashOpacity = useTransform(scrollYProgress, inputRange, outputRange)
  const smoothFlash = useSpring(flashOpacity, { stiffness: 800, damping: 30 })

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-30 bg-black"
      style={{ opacity: smoothFlash }}
    />
  )
}

function ArtworkLayer({
  artifact,
  eager = false,
}: {
  artifact: Artifact
  eager?: boolean
}) {
  const [failed, setFailed] = useState(false)

  if (!artifact.imageUrl || failed) {
    return (
      <div
        role="img"
        aria-label={`${artifact.title} is temporarily unavailable`}
        className="absolute inset-0 flex flex-col items-center justify-center bg-[#0d0d0d] px-8 text-center"
      >
        <span className="h-px w-14 bg-gold/40" />
        <span className="mt-6 font-serif text-3xl text-foreground/65">
          Artwork unavailable
        </span>
        <span className="mt-3 font-sans text-[0.58rem] tracking-[0.22em] text-gold/45 uppercase">
          {artifact.title}
        </span>
      </div>
    )
  }

  return (
    <>
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[#080808]"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(201,168,106,0.08), transparent 55%), #080808',
        }}
      />
      <div className="absolute inset-0 flex items-center justify-center">
        <img
          src={artifact.imageUrl}
          alt={artifact.title}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          onError={() => setFailed(true)}
          className="h-auto w-auto max-h-full max-w-full object-contain shadow-[0_30px_90px_rgba(0,0,0,0.65)]"
          style={{ backfaceVisibility: 'hidden' }}
          draggable={false}
        />
      </div>
    </>
  )
}

function PaintingFrame({
  artifact,
  order,
  total,
  scrollYProgress,
}: {
  artifact: Artifact
  order: number
  total: number
  scrollYProgress: MotionValue<number>
}) {
  const start = order / total
  const before = start - 0.45 / total
  const holdIn = (order + 0.22) / total
  const holdOut = (order + 0.78) / total
  const end = (order + 1) / total
  const after = end + 0.45 / total
  const edgeOpacity = order === 0 || order === total - 1 ? 1 : 0.45

  const opacity = useTransform(
    scrollYProgress,
    [before, start, holdIn, holdOut, end, after],
    [0, edgeOpacity, 1, 1, edgeOpacity, 0],
  )
  const scale = useTransform(
    scrollYProgress,
    [before, start, holdIn, holdOut, end, after],
    [1.025, 1.015, 1, 1, 0.992, 0.982],
  )
  const captionY = useTransform(
    scrollYProgress,
    [before, holdIn, holdOut, after],
    [30, 0, 0, -24],
  )
  // Caption fades in slightly after the painting itself arrives
  const captionOpacity = useTransform(
    scrollYProgress,
    [start, holdIn, holdOut, end],
    [0, 1, 1, 0],
  )

  const smoothOpacity = useSpring(opacity, { stiffness: 140, damping: 26 })
  const smoothScale = useSpring(scale, { stiffness: 100, damping: 24 })
  const smoothCaptionY = useSpring(captionY, { stiffness: 120, damping: 22 })

  return (
    <motion.div
      style={{ opacity: smoothOpacity }}
      className="pointer-events-none absolute inset-0"
    >
      {/* Painting — pinned to right side */}
      <motion.div style={{ scale: smoothScale }} className="absolute inset-0">
        <div className="absolute top-0 right-0 bottom-0 w-[52%] flex items-center justify-center p-8">
          <ArtworkLayer artifact={artifact} eager={order === 0} />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/5 to-black/20" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/40 to-transparent" />
      </motion.div>

      {/* Caption — left half, generous spacing */}
      <motion.div
        style={{ y: smoothCaptionY, opacity: captionOpacity }}
        className="absolute bottom-0 left-0 flex w-[48%] flex-col gap-5 px-10 pb-20 md:px-16 md:pb-24"
      >
        <div className="flex items-center gap-4">
          <span className="font-serif text-2xl font-light text-gold opacity-70">
            {artifact.index}
          </span>
          <span className="h-px w-10 bg-gold/40" />
          <span className="font-sans text-[0.6rem] tracking-[0.2em] text-foreground/60 uppercase">
            {artifact.origin}
          </span>
        </div>
        <h3 className="font-serif text-3xl leading-[1.1] text-foreground md:text-5xl">
          {artifact.title}
        </h3>
        <p className="font-sans text-sm leading-relaxed text-foreground/70 max-w-sm">
          {artifact.body}
        </p>
      </motion.div>
    </motion.div>
  )
}

export function CinematicZoomGallery({ paintings }: { paintings: Artifact[] }) {
  const sectionRef = useRef<HTMLDivElement>(null)
  const prefersReducedMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  })

  if (paintings.length === 0) return null

  if (prefersReducedMotion) {
    return (
      <div className="mx-auto flex max-w-6xl flex-col gap-24 px-6 pb-24 md:px-12">
        {paintings.map((artifact, index) => (
          <article
            key={artifact.index}
            className="overflow-hidden border border-gold/15 bg-black"
          >
            <div className="relative aspect-[16/10] min-h-[28rem]">
              <ArtworkLayer artifact={artifact} eager={index === 0} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-black/30" />
              <div className="absolute inset-x-0 bottom-0 flex flex-col gap-3 px-6 pb-10 text-center md:px-12 md:text-left">
                <div className="flex items-center justify-center gap-4 md:justify-start">
                  <span className="font-serif text-2xl font-light text-gold opacity-70">
                    {artifact.index}
                  </span>
                  <span className="h-px w-12 bg-gold/40" />
                  <span className="font-sans text-[0.6rem] tracking-[0.2em] text-foreground/60 uppercase">
                    {artifact.origin}
                  </span>
                </div>
                <h3 className="font-serif text-4xl leading-[1.05] text-foreground md:text-6xl">
                  {artifact.title}
                </h3>
                <p className="mx-auto max-w-md font-sans text-sm leading-relaxed text-foreground/70 md:mx-0">
                  {artifact.body}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>
    )
  }

  return (
    <div
      ref={sectionRef}
      style={{ height: `${paintings.length * SEGMENT_VH}vh` }}
      className="relative bg-black"
    >
      <div className="sticky top-0 h-screen overflow-hidden">
        {/* Gold line at top */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-20 h-px bg-gradient-to-r from-transparent via-gold/35 to-transparent"
        />

        {/* Index counter top-right */}
        <div className="pointer-events-none absolute top-10 right-6 z-20 font-sans text-xs tracking-[0.2em] text-foreground/50 uppercase md:right-12">
          <ActiveIndex total={paintings.length} scrollYProgress={scrollYProgress} />
        </div>

        {/* Scroll hint — fades once scrolling starts */}
        <ScrollHint scrollYProgress={scrollYProgress} />

        {/* All painting layers */}
        {paintings.map((artifact, i) => (
          <PaintingFrame
            key={artifact.index}
            artifact={artifact}
            order={i}
            total={paintings.length}
            scrollYProgress={scrollYProgress}
          />
        ))}

        {/* Black flash between paintings */}
        <TransitionFlash
          scrollYProgress={scrollYProgress}
          total={paintings.length}
        />
      </div>
    </div>
  )
}

function ActiveIndex({
  total,
  scrollYProgress,
}: {
  total: number
  scrollYProgress: MotionValue<number>
}) {
  const raw = useTransform(scrollYProgress, (v) =>
    Math.min(total, Math.max(1, Math.round(v * total) + 1)),
  )
  return (
    <motion.span>
      <motion.span>{raw}</motion.span> / {total}
    </motion.span>
  )
}

// Subtle "scroll to explore" hint that vanishes once the user starts scrolling
function ScrollHint({ scrollYProgress }: { scrollYProgress: MotionValue<number> }) {
  const opacity = useTransform(scrollYProgress, [0, 0.04], [1, 0])
  return (
    <motion.div
      style={{ opacity }}
      className="pointer-events-none absolute bottom-10 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-2"
    >
      <span className="font-sans text-[0.6rem] tracking-[0.25em] text-foreground/40 uppercase">
        Scroll to explore
      </span>
      <motion.div
        className="h-8 w-px bg-gradient-to-b from-gold/60 to-transparent"
        animate={{ scaleY: [1, 0.4, 1], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
      />
    </motion.div>
  )
}
