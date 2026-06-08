'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { ZoomIn, X } from 'lucide-react'
import type { Lang } from '@/lib/translations'
import type { Theme } from '@/app/page'
import translations from '@/lib/translations'

interface GalleryProps { lang: Lang; theme: Theme }

// project-3.jpg lives in Colour Options
const IMAGES = [
  ...Array.from({ length: 2 }, (_, i) => `/images/project-${i + 1}.jpg`),
  ...Array.from({ length: 10 }, (_, i) => `/images/project-${i + 4}.jpg`),
]

const SPANS: Record<number, string> = { 0: 'col-span-2 row-span-2', 5: 'col-span-2', 10: 'col-span-2' }

export default function Gallery({ lang, theme }: GalleryProps) {
  const t = translations[lang].gallery
  const d = theme === 'dark'
  const [lightbox, setLightbox] = useState<string | null>(null)

  return (
    <section id="gallery" className="py-32 relative overflow-hidden transition-colors duration-500"
      style={{ backgroundColor: d ? 'rgba(10,22,40,0.25)' : 'rgba(253,242,215,0.55)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="text-center mb-16">
          <span className="inline-block text-orange-500 text-xs font-black uppercase tracking-[0.25em] mb-4">
            {lang === 'en' ? 'Portfolio' : '项目案例'}
          </span>
          <h2 className={`text-4xl sm:text-5xl lg:text-6xl font-black mb-5 leading-tight ${d ? 'text-white' : 'text-stone-900'}`}>
            {t.heading}
          </h2>
          <p className={`text-lg max-w-2xl mx-auto ${d ? 'text-white/40' : 'text-stone-500'}`}>{t.subheading}</p>
        </motion.div>

        {/* Desktop masonry */}
        <div className="hidden lg:grid grid-cols-4 auto-rows-[200px] gap-3">
          {IMAGES.map((src, i) => (
            <motion.div key={i} className={`${SPANS[i] ?? ''} rounded-2xl overflow-hidden relative group cursor-pointer border`}
              style={{ borderColor: d ? 'rgba(255,255,255,0.06)' : 'rgba(180,120,40,0.12)' }}
              initial={{ opacity: 0, scale: 0.94 }} whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.55, delay: (i % 6) * 0.06, ease: [0.21, 0.47, 0.32, 0.98] }}
              whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
              onClick={() => setLightbox(src)}>
              <img src={src} alt={`Project ${i + 1}`}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-center justify-center">
                <ZoomIn size={28} className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Mobile */}
        <div className="grid lg:hidden grid-cols-2 gap-3">
          {IMAGES.map((src, i) => (
            <motion.div key={i} className="rounded-2xl overflow-hidden relative h-44 cursor-pointer"
              initial={{ opacity: 0, scale: 0.94 }} whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }} transition={{ duration: 0.5, delay: (i % 4) * 0.05 }}
              onClick={() => setLightbox(src)}>
              <img src={src} alt={`Project ${i + 1}`} className="w-full h-full object-cover" />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ backgroundColor: 'rgba(0,0,0,0.92)' }}
          onClick={() => setLightbox(null)}>
          <motion.img initial={{ scale: 0.85, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.25 }} src={lightbox} alt="Project"
            className="max-w-full max-h-[90vh] rounded-2xl shadow-2xl object-contain"
            onClick={e => e.stopPropagation()} />
          <button className="absolute top-6 right-6 text-white/60 hover:text-white transition-colors"
            onClick={() => setLightbox(null)}><X size={28} /></button>
        </motion.div>
      )}
    </section>
  )
}
