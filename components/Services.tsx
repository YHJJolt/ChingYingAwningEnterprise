'use client'

import { motion } from 'framer-motion'
import { Home, Building2, Hammer, Flame, DoorOpen, Factory } from 'lucide-react'
import type { Lang } from '@/lib/translations'
import type { Theme } from '@/app/page'
import translations from '@/lib/translations'

interface ServicesProps { lang: Lang; theme: Theme }

const iconMap = { tent: Home, building: Building2, hammer: Hammer, flame: Flame, door: DoorOpen, factory: Factory }

export default function Services({ lang, theme }: ServicesProps) {
  const t = translations[lang].services
  const d = theme === 'dark'

  return (
    <section id="services" className="py-32 relative overflow-hidden transition-colors duration-500"
      style={{ backgroundColor: d ? 'rgba(10,22,40,0.25)' : 'rgba(253,242,215,0.55)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="text-center mb-20">
          <span className="inline-block text-orange-500 text-xs font-black uppercase tracking-[0.25em] mb-4">
            {lang === 'en' ? 'What We Do' : '我们的业务'}
          </span>
          <h2 className={`text-4xl sm:text-5xl lg:text-6xl font-black mb-5 leading-tight ${d ? 'text-white' : 'text-stone-900'}`}>
            {t.heading}
          </h2>
          <p className={`text-lg max-w-2xl mx-auto ${d ? 'text-white/40' : 'text-stone-500'}`}>{t.subheading}</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {t.list.map((service, i) => {
            const Icon = iconMap[service.icon as keyof typeof iconMap]
            return (
              <motion.div key={i}
                initial={{ opacity: 0, y: 60 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.65, delay: i * 0.08, ease: [0.21, 0.47, 0.32, 0.98] }}
                whileHover={{ y: -6, transition: { duration: 0.25 } }}
                className="group relative rounded-3xl p-8 overflow-hidden cursor-default border transition-all duration-300"
                style={{
                  backgroundColor: d ? 'rgba(15,32,64,0.5)' : 'rgba(255,252,242,0.92)',
                  borderColor: d ? 'rgba(255,255,255,0.08)' : 'rgba(180,120,40,0.14)',
                  boxShadow: d ? 'none' : '0 2px 12px rgba(140,80,20,0.08)',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = 'rgba(249,115,22,0.5)'
                  e.currentTarget.style.backgroundColor = d ? 'rgba(249,115,22,0.06)' : 'rgba(15,32,64,1)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = d ? 'rgba(255,255,255,0.08)' : 'rgba(180,120,40,0.14)'
                  e.currentTarget.style.backgroundColor = d ? 'rgba(15,32,64,0.5)' : 'rgba(255,252,242,0.92)'
                }}
              >
                <div className="absolute -top-3 -right-2 text-8xl font-black select-none leading-none"
                  style={{ color: 'rgba(249,115,22,0.18)' }}>
                  {String(i + 1).padStart(2, '0')}
                </div>
                <div className="relative">
                  <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-colors duration-300 group-hover:bg-orange-500"
                    style={{ backgroundColor: d ? 'rgba(249,115,22,0.12)' : 'rgba(249,115,22,0.10)' }}>
                    <Icon size={24} className="text-orange-500 group-hover:text-white transition-colors duration-300" />
                  </div>
                  <h3 className={`text-lg font-bold mb-3 group-hover:text-white transition-colors duration-300 ${d ? 'text-white' : 'text-stone-800'}`}>
                    {service.title}
                  </h3>
                  <p className={`text-sm leading-relaxed group-hover:text-white/60 transition-colors duration-300 ${d ? 'text-white/45' : 'text-stone-500'}`}>
                    {service.desc}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
