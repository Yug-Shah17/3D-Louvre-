import SmoothScroll from '@/components/smooth-scroll'
import GrainOverlay from '@/components/grain-overlay'
import PyramidScene from '@/components/pyramid-scene'
import HeroOverlay from '@/components/hero-overlay'
import CollectionSection from '@/components/collection-section'
import VisitSection from '@/components/visit-section'
import Preloader from '@/components/preloader'
import { Footer }from '@/components/footer';

export default function Page() {
  return (
    <SmoothScroll>
      <Preloader />
      <div className="relative bg-background">
        
        {/* Filmic grain */}
        <GrainOverlay />

        {/* 3D scene: fixed, behind the UI */}
        <PyramidScene />

        {/* Soft radial vignette */}
        <div 
          className="pointer-events-none fixed inset-0 z-[1]"
          style={{
            background: 'radial-gradient(ellipse at 50% 60%, transparent 40%, rgba(10,10,10,0.55) 100%)'
          }}
          aria-hidden="true"
        />

        {/* Hero */}
        <section id="exhibit" className="relative z-10">
          <HeroOverlay />
        </section>

        {/* Main Content */}
        <CollectionSection />
        <VisitSection />
        
        {/* Footer */}
        <Footer />
        
      </div>
    </SmoothScroll>
  )
}
