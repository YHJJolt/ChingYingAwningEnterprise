'use client'

import { motion } from 'framer-motion'
import { MapPin, Phone, Clock, MessageCircle } from 'lucide-react'
import type { Lang } from '@/lib/translations'
import type { Theme } from '@/app/page'
import translations from '@/lib/translations'

interface ContactProps { lang: Lang; theme: Theme }

export default function Contact({ lang, theme }: ContactProps) {
  const t = translations[lang].contact
  const d = theme === 'dark'

  const infoItems = [
    { icon: MapPin, label: t.address, value: t.addressVal, href: undefined },
    { icon: Phone,  label: t.phone,   value: t.phoneVal,   href: 'tel:+60126010705' },
    { icon: Clock,  label: t.hours,   value: t.hoursVal,   href: undefined },
  ]

  return (
    <section id="contact" className="pt-16 pb-32 relative overflow-hidden transition-colors duration-500"
      style={{ backgroundColor: d ? 'rgba(3,13,31,0.22)' : 'rgba(253,242,215,0.55)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="text-center mb-20">
          <span className="inline-block text-orange-500 text-xs font-black uppercase tracking-[0.25em] mb-4">
            {lang === 'en' ? 'Contact' : '联系'}
          </span>
          <h2 className={`text-4xl sm:text-5xl lg:text-6xl font-black mb-5 leading-tight ${d ? 'text-white' : 'text-stone-900'}`}>
            {t.heading}
          </h2>
          <p className={`text-lg max-w-2xl mx-auto ${d ? 'text-white/40' : 'text-stone-500'}`}>{t.subheading}</p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="space-y-6 flex flex-col justify-center">
            {infoItems.map((item, i) => (
              <motion.div key={i} initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.6 }} className="flex gap-4">
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 border"
                  style={{
                    backgroundColor: d ? 'rgba(255,255,255,0.05)' : 'rgba(249,115,22,0.08)',
                    borderColor: d ? 'rgba(255,255,255,0.10)' : 'rgba(249,115,22,0.20)',
                  }}>
                  <item.icon size={18} className="text-orange-500" />
                </div>
                <div className="pt-0.5">
                  <div className={`text-xs font-bold uppercase tracking-wider mb-1 ${d ? 'text-white/40' : 'text-stone-400'}`}>{item.label}</div>
                  {item.href
                    ? <a href={item.href} className={`text-sm font-semibold transition-colors hover:text-orange-500 ${d ? 'text-white' : 'text-stone-800'}`}>{item.value}</a>
                    : <div className={`text-sm leading-relaxed ${d ? 'text-white/70' : 'text-stone-600'}`}>{item.value}</div>
                  }
                </div>
              </motion.div>
            ))}

            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: 0.35, duration: 0.6 }} className="pt-2">
              <motion.a href="https://wa.me/60126010705" target="_blank" rel="noopener noreferrer"
                whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-3 bg-green-500 hover:bg-green-400 text-white font-bold px-8 py-4 rounded-2xl shadow-xl shadow-green-500/20 transition-colors text-base">
                <MessageCircle size={22} />
                {t.ctaWA}
              </motion.a>
              <p className={`text-xs mt-3 ${d ? 'text-white/25' : 'text-stone-400'}`}>
                {lang === 'en' ? 'Opens WhatsApp — type your message directly' : '打开 WhatsApp，直接输入您的消息'}
              </p>
            </motion.div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="rounded-3xl overflow-hidden border shadow-xl"
            style={{ minHeight: '420px', borderColor: d ? 'rgba(255,255,255,0.10)' : 'rgba(180,120,40,0.18)' }}>
            <iframe
              src="https://maps.google.com/maps?q=Ching+Ying+Awning+Enterprise&output=embed&z=18&hl=en"
              width="100%" height="100%"
              style={{ border: 0, minHeight: '420px', display: 'block' }}
              allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"
              title="Ching Ying Awning Location" />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
