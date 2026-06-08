'use client'

import { motion } from 'framer-motion'
import { Phone, MapPin, MessageCircle } from 'lucide-react'
import type { Lang } from '@/lib/translations'
import type { Theme } from '@/app/page'
import translations from '@/lib/translations'

interface FooterProps { lang: Lang; theme: Theme }

export default function Footer({ lang, theme }: FooterProps) {
  const t = translations[lang].footer
  const nav = translations[lang].nav
  const year = new Date().getFullYear()
  const d = theme === 'dark'

  const textMuted = d ? 'text-white/30' : 'text-stone-400'
  const textHover = d ? 'hover:text-orange-400' : 'hover:text-orange-500'
  const divider   = d ? 'border-white/5' : 'border-amber-200/60'

  return (
    <footer className="border-t relative transition-colors duration-500"
      style={{
        backgroundColor: d ? 'rgba(2,9,20,0.50)' : 'rgba(250,235,205,0.75)',
        borderColor:     d ? 'rgba(255,255,255,0.06)' : 'rgba(180,120,40,0.18)',
      }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 relative">

        {/* Top row: logo + nav + contact */}
        <div className="flex flex-col lg:flex-row lg:items-start gap-12 mb-8">

          {/* Brand */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.6 }}
            className="flex-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="relative w-10 h-10">
                <div className="absolute inset-0 bg-orange-500 rounded-xl rotate-6 opacity-30" />
                <div className="relative w-10 h-10 border rounded-xl flex items-center justify-center"
                  style={{ backgroundColor: '#0a1628', borderColor: 'rgba(255,255,255,0.10)' }}>
                  <span className="text-white font-black text-sm">CY</span>
                </div>
              </div>
              <div>
                <div className={`font-bold text-sm leading-tight ${d ? 'text-white' : 'text-stone-900'}`}>
                  Ching Ying Awning Enterprise
                </div>
                <div className="text-orange-500 text-sm font-semibold mt-0.5">精英涼逢</div>
              </div>
            </div>
            <p className={`text-sm leading-relaxed max-w-xs ${textMuted}`}>{t.tagline}</p>
          </motion.div>

          {/* Nav links */}
          <div className="flex-shrink-0">
            <div className={`text-xs font-bold uppercase tracking-widest mb-4 ${d ? 'text-white/40' : 'text-stone-500'}`}>
              {t.quickLinks}
            </div>
            <ul className="space-y-2.5">
              {[
                { label: nav.home,     href: '#home' },
                { label: nav.services, href: '#services' },
                { label: nav.about,    href: '#about' },
                { label: nav.gallery,  href: '#gallery' },
                { label: nav.contact,  href: '#contact' },
              ].map(link => (
                <li key={link.href}>
                  <a href={link.href}
                    className={`text-sm transition-colors ${d ? 'text-white/40' : 'text-stone-500'} ${textHover}`}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact info */}
          <div className="flex-shrink-0 min-w-[220px]">
            <div className={`text-xs font-bold uppercase tracking-widest mb-4 ${d ? 'text-white/40' : 'text-stone-500'}`}>
              {t.contactUs}
            </div>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={15} className="text-orange-500 mt-0.5 flex-shrink-0" />
                <span className={`text-sm leading-relaxed ${textMuted}`}>
                  88H, Jalan Kampung Pisang<br />Ayer Itam, 11500 Penang
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={15} className="text-orange-500 flex-shrink-0" />
                <a href="tel:+60126010705"
                  className={`text-sm transition-colors ${d ? 'text-white/40' : 'text-stone-500'} ${textHover}`}>
                  012-601 0705
                </a>
              </li>
              <li className="flex items-center gap-3">
                <MessageCircle size={15} className="text-green-500 flex-shrink-0" />
                <a href="https://wa.me/60126010705" target="_blank" rel="noopener noreferrer"
                  className={`text-sm transition-colors ${d ? 'text-white/40' : 'text-stone-500'} hover:text-green-500`}>
                  WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className={`border-t pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 ${divider}`}>
          <p className={`text-xs ${textMuted}`}>© {year} Ching Ying Awning Enterprise. {t.rights}</p>
          <p className={`text-xs ${textMuted}`}>Penang, Malaysia</p>
        </div>

      </div>
    </footer>
  )
}
