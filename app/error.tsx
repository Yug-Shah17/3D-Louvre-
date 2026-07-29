'use client'

import { useEffect } from 'react'
import GrainOverlay from '@/components/grain-overlay'
import Magnetic from '@/components/magnetic'

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <GrainOverlay />
      <main className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 text-center">
        <span className="font-sans text-[0.62rem] tracking-[0.32em] text-gold/55 uppercase">
          Exhibition interrupted
        </span>
        <h1 className="mt-7 max-w-3xl font-serif text-6xl leading-[0.95] text-foreground md:text-8xl">
          The gallery needs a moment.
        </h1>
        <p className="mt-8 max-w-md font-sans text-sm leading-relaxed text-foreground/50">
          A work could not be prepared. You can try opening this room again.
        </p>
        <Magnetic className="mt-10 inline-flex">
          <button
            type="button"
            onClick={reset}
            className="border border-gold/45 px-8 py-4 font-sans text-[0.65rem] tracking-[0.25em] text-foreground uppercase transition-colors hover:border-gold hover:bg-gold hover:text-background"
          >
            Try again
          </button>
        </Magnetic>
      </main>
    </div>
  )
}
