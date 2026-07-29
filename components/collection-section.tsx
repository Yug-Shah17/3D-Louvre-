'use client'

import { useRef, useState } from 'react'
import { motion, AnimatePresence, Variants } from 'framer-motion'
import { SplitReveal } from '@/components/split-reveal'
import { StatuePlaceholder } from '@/components/statue-placeholder'
import { CinematicZoomGallery } from '@/components/cinematic-zoom-gallery'
import Magnetic from '@/components/magnetic'

type Artifact = {
  index: string
  title: string
  origin: string
  body: string
  modelUrl?: string
  imageUrl?: string
}

// 3D STATUES ARRAY 
const STATUES: Artifact[] = [
  { index: '01', title: 'Julius Caesar', origin: 'Roman Republic · 1st Century BCE', body: 'A masterful depiction of the famed Roman dictator. Notice the stern, commanding presence captured in the facial structure, reflecting the stoic, realistic ideals of Roman portraiture.', modelUrl: '/julius.glb' },
  { index: '02', title: 'Statue of Zeus', origin: 'Ancient Greece', body: 'The king of the Olympian gods. This monumental form showcases the Hellenistic emphasis on divine power, imposing muscularity, and dramatic, sweeping tension.', modelUrl: '/zeus.glb' },
  { index: '03', title: 'Monumental Moai Head', origin: 'Rapa Nui (Easter Island) · c. 1100–1500 CE', body: 'Carved from volcanic tuff, the Moai represent deified ancestors. The oversized head and stylized facial features command respect and embody the profound spiritual lineage of the Rapa Nui people.', modelUrl: '/tete_monumentale_de_moai.glb' },
  { index: '04', title: 'Funerary Lion of Glyphada', origin: 'Ancient Greece · 4th Century BCE', body: 'Originally serving as a tomb guardian, this fierce feline sculpture symbolizes courage and eternal protection for the departed in the afterlife, a striking motif in Classical Athenian cemeteries.', modelUrl: '/lion_funeraire_glyphada_3d_scan_louvre.glb' },
  { index: '05', title: 'Sleeping Hermaphroditos', origin: 'Roman copy of a Greek original · 2nd Century CE', body: 'A renowned life-size marble sculpture depicting Hermaphroditos asleep upon a mattress. It masterfully blends delicate, flowing beauty with anatomical surprise.', modelUrl: '/sleeping_hermaphroditos.glb' }
]

// 2D PAINTINGS ARRAY
const PAINTINGS: Artifact[] = [
  { index: '01', title: 'Mona Lisa', origin: 'Leonardo da Vinci · c. 1503', body: 'The enigmatic smile that captivated the world. A triumph of sfumato technique, where subtle gradations of light and shadow blur the lines of reality.', imageUrl: '/MonaLisa.jpeg' },
  { index: '02', title: 'The Wedding at Cana', origin: 'Paolo Veronese · 1563', body: 'A sweeping, monumental canvas depicting the biblical miracle of water turned to wine, famously staged as a lavish Venetian banquet.', imageUrl: '/Wedding.jpeg' },
  { index: '03', title: 'Liberty Leading the People', origin: 'Eugène Delacroix · 1830', body: 'The ultimate symbol of the French Revolution. A breathtaking fusion of fierce realism and romantic idealism pushing forward through the barricades.', imageUrl: '/Liberty.jpeg' },
  { index: '04', title: 'The Coronation of Napoleon', origin: 'Jacques-Louis David · 1807', body: 'An imposing masterpiece of neoclassical propaganda, capturing the sheer scale and grandeur of Napoleon crowning Josephine in Notre-Dame.', imageUrl: '/Coronation.jpeg' },
  { index: '05', title: 'The Raft of the Medusa', origin: 'Théodore Géricault · 1819', body: 'A harrowing, violently emotive depiction of a real-life shipwreck. This painting shattered the polite norms of neoclassical art and birthed French Romanticism.', imageUrl: '/Medusa.jpeg' },
  { index: '06', title: 'Oath of the Horatii', origin: 'Jacques-Louis David · 1784', body: 'Jacques-Louis David’s defining work of Neoclassicism, depicting a scene from Roman legend where three brothers swear to defend Rome.', imageUrl: '/06.jpeg' },
  { index: '07', title: 'The Virgin and Child with Saint Anne', origin: 'Leonardo da Vinci · c. 1503', body: 'A masterful example of Leonardo da Vinci’s iconic sfumato technique, where subtle gradations of light and shadow create an ethereal atmosphere.', imageUrl: '/07.jpeg' },
  { index: '08', title: 'The Lacemaker', origin: 'Johannes Vermeer · c. 1669', body: 'A pinnacle of Johannes Vermeer’s work, capturing an intimate moment of quiet, domestic concentration with scientific precision.', imageUrl: '/08.jpeg' },
  { index: '09', title: 'Et in Arcadia ego', origin: 'Nicolas Poussin · c. 1637', body: 'Nicolas Poussin’s evocative meditation on mortality, centered around a group of shepherds discovering a tomb in the idyllic, classical landscape of Arcadia.', imageUrl: '/09.jpeg' },
  { index: '10', title: 'The Death of the Virgin', origin: 'Caravaggio · c. 1605', body: 'A revolutionary work by Caravaggio, notorious for its raw, unflinching realism and rejection of idealized religious iconography.', imageUrl: '/10.jpeg' }
]

const verticalVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
}

export default function CollectionSection() {
  const [activeTab, setActiveTab] = useState<'statues' | 'paintings'>('statues')
  const targetRef = useRef<HTMLElement>(null)

  const handleTabClick = (tab: 'statues' | 'paintings') => {
    setActiveTab(tab)
    if (targetRef.current) {
      window.scrollTo({ top: targetRef.current.offsetTop, behavior: 'smooth' })
    }
  }

  return (
    <section 
      ref={targetRef} 
      id="collection" 
      className="relative z-10 min-h-screen bg-transparent"
    >
      <div className="relative pt-24">
        
        <header className="relative z-20 mb-16 flex flex-col items-center px-6 text-center md:mb-24">
          {/* REMOVED: "Curated Exhibits" span is gone entirely */}
          <SplitReveal as="h2" className="font-serif text-5xl md:text-7xl text-gold-gradient">
            The Collection
          </SplitReveal>
          
          <div className="mt-10 flex items-center gap-10 md:gap-14">
            {['statues', 'paintings'].map((tab) => (
              <Magnetic key={tab} strength={8}>
                <button 
                  type="button"
                  onClick={() => handleTabClick(tab as 'statues' | 'paintings')}
                  aria-pressed={activeTab === tab}
                  className={`font-sans text-sm tracking-[0.22em] uppercase transition-all duration-300 md:text-base ${
                    activeTab === tab ? 'scale-105 text-gold' : 'text-foreground/40 hover:text-foreground'
                  }`}
                >
                  {tab}
                </button>
              </Magnetic>
            ))}
          </div>
        </header>

        <AnimatePresence mode="wait">
          {activeTab === 'statues' ? (
            <motion.div
              key="statues"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="mx-auto max-w-7xl px-6 pb-40 md:px-12 flex flex-col gap-32"
            >
              {STATUES.map((artifact, i) => (
                <motion.article
                  key={artifact.index}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  variants={verticalVariants}
                  className={`grid grid-cols-1 items-center gap-12 md:grid-cols-2 md:gap-24 ${
                    i % 2 === 1 ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  <div className="w-full" data-cursor="view">
                    <StatuePlaceholder label={artifact.title} modelUrl={artifact.modelUrl} />
                  </div>
                  <div className="flex flex-col gap-6">
                    <div className="flex items-center gap-4">
                      <span className="font-serif text-gold text-2xl font-light opacity-50">{artifact.index}</span>
                      <span className="h-px w-12 bg-gold/30" />
                      <span className="font-sans text-[0.6rem] tracking-[0.2em] text-foreground/40 uppercase">{artifact.origin}</span>
                    </div>
                    <h3 className="font-serif text-4xl md:text-5xl text-foreground leading-[1.1]">{artifact.title}</h3>
                    <p className="font-sans text-sm leading-relaxed text-foreground/60 max-w-md">{artifact.body}</p>
                  </div>
                </motion.article>
              ))}

              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.5 }}
                variants={verticalVariants}
                className="flex flex-col items-center border-t border-gold/20 pt-16 text-center md:pt-20"
              >
                <span className="mb-4 font-sans text-[0.65rem] uppercase tracking-[0.28em] text-foreground/40">
                  Continue through the collection
                </span>
                <h3 className="mb-8 font-serif text-3xl text-foreground md:text-5xl">
                  Enter the paintings
                </h3>
                <Magnetic strength={10}>
                  <button
                    type="button"
                    onClick={() => handleTabClick('paintings')}
                    className="group inline-flex items-center gap-4 border border-gold/40 px-8 py-4 font-sans text-xs uppercase tracking-[0.22em] text-gold transition-colors duration-300 hover:border-gold hover:bg-gold hover:text-background md:px-10 md:py-5 md:text-sm"
                  >
                    View paintings
                    <span
                      aria-hidden="true"
                      className="text-base transition-transform duration-300 group-hover:translate-y-1"
                    >
                      ↓
                    </span>
                  </button>
                </Magnetic>
              </motion.div>
            </motion.div>
          ) : (
            <motion.div
              key="paintings"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="pb-24"
            >
              <CinematicZoomGallery paintings={PAINTINGS} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
