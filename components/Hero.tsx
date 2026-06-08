'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { MessageCircle, ChevronDown } from 'lucide-react'
import type { Lang } from '@/lib/translations'
import type { Theme } from '@/app/page'
import translations from '@/lib/translations'

interface HeroProps { lang: Lang; theme: Theme }

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.14 } },
}
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] } },
}

const services = [
  'Awning Works', 'Roof Works', 'Metal Works',
  'Welding', 'Aluminium Gates', 'Industrial Projects',
  '遮阳棚工程', '屋顶工程', '金属加工', '烧铁焊接', '铝合金大门', '工业项目',
]

export default function Hero({ lang, theme }: HeroProps) {
  const t = translations[lang].hero
  const ref = useRef<HTMLDivElement>(null)
  const { scrollY } = useScroll()
  const d = theme === 'dark'

  const ticker = [...services, ...services]

  // Light mode colours
  const sectionBg   = d ? 'transparent' : 'rgba(250,235,205,0.72)'
  const fadeBg      = d ? 'rgba(3,13,31,0.6)' : 'rgba(253,248,240,0.65)'
  const headingCls  = d ? 'text-white' : 'text-stone-900'
  const subtitleCls = d ? 'text-white/50' : 'text-stone-500'
  const badgeBg     = d ? 'rgba(255,255,255,0.05)' : 'rgba(180,100,30,0.08)'
  const badgeBorder = d ? 'rgba(255,255,255,0.10)' : 'rgba(180,100,30,0.22)'
  const badgeText   = d ? 'rgba(255,255,255,0.80)' : '#7C3A10'
  const marqueeBorder = d ? 'rgba(255,255,255,0.15)' : 'rgba(160,100,40,0.20)'
  const marqueeText   = d ? 'rgba(255,255,255,0.50)' : 'rgba(100,55,15,0.55)'
  const chevronCls    = d ? 'text-white/30 hover:text-orange-400' : 'text-amber-600/50 hover:text-orange-500'

  return (
    <section
      id="home"
      ref={ref}
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden transition-colors duration-500"
      style={{ backgroundColor: sectionBg }}
    >
      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-40 pointer-events-none"
        style={{ background: `linear-gradient(to bottom, transparent, ${fadeBg})` }} />

      {/* Main content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center w-full" style={{ marginTop: '-60px' }}>
        <motion.div variants={stagger} initial="hidden" animate="visible" className="flex flex-col items-center">

          {/* Badge */}
          <motion.div variants={fadeUp} className="float mb-10">
            <span className="inline-flex items-center gap-2.5 rounded-full px-5 py-2 text-sm font-medium"
              style={{ backgroundColor: badgeBg, border: `1px solid ${badgeBorder}`, color: badgeText }}>
              <span className="relative flex h-2 w-2">
                <span className="ping-slow absolute inline-flex h-full w-full rounded-full bg-orange-400" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-orange-500" />
              </span>
              {t.badge}
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h1 variants={fadeUp}
            className={`text-5xl sm:text-6xl lg:text-8xl font-black leading-[0.95] tracking-tight mb-6 ${headingCls}`}>
            {t.line1}
            <br />
            <span className="gradient-pan bg-gradient-to-r from-orange-400 via-amber-400 to-orange-500 bg-clip-text text-transparent">
              {t.line2}
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p variants={fadeUp} className={`text-base sm:text-lg lg:text-xl max-w-xl mx-auto mb-12 leading-relaxed ${subtitleCls}`}>
            {t.subtitle}
          </motion.p>

          {/* WhatsApp CTA */}
          <motion.div variants={fadeUp}>
            <motion.a href="https://wa.me/60126010705" target="_blank" rel="noopener noreferrer"
              whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-3 bg-green-500 hover:bg-green-400 text-white font-bold px-10 py-4 rounded-full shadow-2xl shadow-green-500/30 transition-colors text-lg">
              <MessageCircle size={22} />
              {t.ctaWA}
            </motion.a>
          </motion.div>
        </motion.div>
      </div>

      {/* Marquee */}
      <div className="absolute bottom-16 left-0 right-0 overflow-hidden pointer-events-none select-none">
        <div className="mb-4" style={{ borderTop: `1px solid ${marqueeBorder}` }} />
        <div className="flex">
          <div className="marquee-track flex whitespace-nowrap">
            {ticker.map((item, i) => (
              <span key={i} className="inline-flex items-center gap-4 px-6 text-sm font-semibold uppercase tracking-widest"
                style={{ color: marqueeText }}>
                {item}
                <span className="text-xs" style={{ color: 'rgba(249,115,22,0.6)' }}>✦</span>
              </span>
            ))}
          </div>
        </div>
        <div className="mt-4" style={{ borderBottom: `1px solid ${marqueeBorder}` }} />
      </div>

      {/* Scroll indicator */}
      <motion.a href="#services" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }}
        className={`absolute bottom-4 left-1/2 -translate-x-1/2 transition-colors z-10 ${chevronCls}`}>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}>
          <ChevronDown size={24} />
        </motion.div>
      </motion.a>
    </section>
  )
}
