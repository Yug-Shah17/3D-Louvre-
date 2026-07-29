import Magnetic from '@/components/magnetic'

export function Footer() {
  return (
    <footer className="border-t border-gold/20 bg-background py-16 text-center text-foreground">
      <div className="mx-auto max-w-4xl px-6">
        <h3 className="font-serif text-xl text-gold mb-8">The Louvre</h3>
       
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-sm font-sans uppercase tracking-[0.2em] text-foreground/60">
          <div>
            <h4 className="text-gold/50 mb-2">Location</h4>
            <p>The Louvre Museum, Rue de Rivoli</p>
            <p>75001 Paris, France</p>
          </div>
          <div>
            <h4 className="text-gold/50 mb-2">Contact</h4>
            <Magnetic>
              <a href="mailto:shahyug12@gmail.com" className="hover:text-gold transition-colors">
                shahyug12@gmail.com
              </a>
            </Magnetic>
          </div>
        </div>
       
        {/* Updated branding to remove "Digital" */}
        <p className="mt-12 text-[0.6rem] text-foreground/30 uppercase tracking-[0.3em]">
          © Created by Yug Shah | All rights reserved
        </p>
        <p className="mt-12 text-[0.6rem] text-foreground/30 uppercase tracking-[0.3em]">3D models sourced from Sketchfab under Creative Commons license — original scans by the Musée du Louvre.</p>
      </div>
    </footer>
  )
}
