import GrainOverlay from '@/components/grain-overlay'
import Magnetic from '@/components/magnetic'
import { Footer } from '@/components/footer'

export default function NotFound() {
  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <GrainOverlay />
      <main className="relative z-10 flex min-h-[82vh] flex-col items-center justify-center px-6 text-center">
        <span className="font-sans text-[0.62rem] tracking-[0.32em] text-gold/55 uppercase">
          Gallery 404
        </span>
        <h1 className="mt-7 font-serif text-7xl leading-none text-gold-gradient md:text-9xl">
          Lost in the Louvre
        </h1>
        <p className="mt-8 max-w-md font-sans text-sm leading-relaxed text-foreground/50">
          This room is not part of the collection, or the work has moved elsewhere.
        </p>
        <Magnetic className="mt-10 inline-flex">
          <a
            href="/"
            className="border border-gold/45 px-8 py-4 font-sans text-[0.65rem] tracking-[0.25em] text-foreground uppercase transition-colors hover:border-gold hover:bg-gold hover:text-background"
          >
            Return to the exhibition
          </a>
        </Magnetic>
      </main>
      <Footer />
    </div>
  )
}
