'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { CheckCircle2, ImageIcon } from 'lucide-react'
import type { Lang } from '@/lib/translations'
import type { Theme } from '@/app/page'
import translations from '@/lib/translations'
import { useCountUp } from '@/hooks/useCountUp'

interface AboutProps { lang: Lang; theme: Theme }

function StatCard({ value, suffix, label, triggered, d }: { value: number; suffix: string; label: string; triggered: boolean; d: boolean }) {
  const count = useCountUp(value, 2000, triggered)
  return (
    <div className="rounded-2xl p-6 text-center border transition-colors duration-300"
      style={{
        backgroundColor: d ? 'rgba(15,32,64,0.45)' : 'rgba(255,252,242,0.95)',
        borderColor: d ? 'rgba(255,255,255,0.08)' : 'rgba(180,120,40,0.15)',
        boxShadow: d ? 'none' : '0 2px 8px rgba(140,80,20,0.08)',
      }}>
      <div className="text-4xl font-black text-orange-500 mb-1">{count}{suffix}</div>
      <div className={`text-xs uppercase tracking-wider ${d ? 'text-white/40' : 'text-stone-500'}`}>{label}</div>
    </div>
  )
}

function InfinityCard({ label, d }: { label: string; d: boolean }) {
  const PATH = 'M 60,25 C 75,5 105,5 105,25 C 105,45 75,45 60,25 C 45,5 15,5 15,25 C 15,45 45,45 60,25 Z'
  return (
    <div className="rounded-2xl p-6 text-center border transition-colors duration-300"
      style={{
        backgroundColor: d ? 'rgba(15,32,64,0.45)' : 'rgba(255,252,242,0.95)',
        borderColor: d ? 'rgba(255,255,255,0.08)' : 'rgba(180,120,40,0.15)',
        boxShadow: d ? 'none' : '0 2px 8px rgba(140,80,20,0.08)',
      }}>
      <div className="flex justify-center mb-1">
        <svg viewBox="0 0 120 50" width="88" height="36">
          <defs>
            <filter id="inf-glow" x="-60%" y="-60%" width="220%" height="220%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
          </defs>
          {/* Faint infinity track */}
          <path d={PATH} fill="none"
            stroke={d ? 'rgba(249,115,22,0.25)' : 'rgba(249,115,22,0.2)'}
            strokeWidth="3" strokeLinecap="round" />
          {/* Outer glow halo */}
          <circle r="7" fill="rgba(249,115,22,0.25)" filter="url(#inf-glow)">
            <animateMotion dur="2.2s" repeatCount="indefinite" path={PATH} />
          </circle>
          {/* Main glowing ball */}
          <circle r="4" fill="#f97316" filter="url(#inf-glow)">
            <animateMotion dur="2.2s" repeatCount="indefinite" path={PATH} />
          </circle>
        </svg>
      </div>
      <div className={`text-xs uppercase tracking-wider ${d ? 'text-white/40' : 'text-stone-500'}`}>{label}</div>
    </div>
  )
}

export default function About({ lang, theme }: AboutProps) {
  const t = translations[lang].about
  const d = theme === 'dark'
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="about" className="py-32 relative overflow-hidden transition-colors duration-500"
      style={{ backgroundColor: d ? 'rgba(3,13,31,0.22)' : 'rgba(253,242,215,0.55)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <motion.div initial={{ opacity: 0, x: -60 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] }}>
            <span className="inline-block text-orange-500 text-xs font-black uppercase tracking-[0.25em] mb-4">
              {lang === 'en' ? 'Who We Are' : '我们是谁'}
            </span>
            <h2 className={`text-4xl sm:text-5xl lg:text-6xl font-black mb-4 leading-tight ${d ? 'text-white' : 'text-stone-900'}`}>
              {t.heading}
            </h2>
            <div className="flex items-center gap-3 mb-8">
              <div className="h-1 w-12 bg-orange-500 rounded-full" />
              <span className={`text-sm ${d ? 'text-white/40' : 'text-stone-400'}`}>{t.subheading}</span>
            </div>
            <p className={`leading-relaxed mb-4 ${d ? 'text-white/70' : 'text-stone-600'}`}>{t.p1}</p>
            <p className={`leading-relaxed mb-10 ${d ? 'text-white/50' : 'text-stone-500'}`}>{t.p2}</p>
            <div className="grid grid-cols-2 gap-3">
              {t.features.map((f, i) => (
                <motion.div key={i} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }} transition={{ delay: i * 0.06, duration: 0.5 }}
                  className="flex items-center gap-2.5">
                  <CheckCircle2 size={15} className="text-orange-500 flex-shrink-0" />
                  <span className={`text-sm ${d ? 'text-white/60' : 'text-stone-600'}`}>{f}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div ref={ref} initial={{ opacity: 0, x: 60 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="space-y-5">
            <div className="grid grid-cols-3 gap-4">
              <StatCard value={20}  suffix="+" label={t.stat1} triggered={inView} d={d} />
              <StatCard value={500} suffix="+" label={t.stat2} triggered={inView} d={d} />
              <InfinityCard label={t.stat3} d={d} />
            </div>

            <motion.div whileHover={{ scale: 1.01 }} transition={{ duration: 0.3 }}
              className="relative rounded-3xl overflow-hidden aspect-video flex items-center justify-center group border transition-colors duration-300"
              style={{
                backgroundColor: d ? 'rgba(15,32,64,0.45)' : 'rgba(255,252,242,0.95)',
                borderColor: d ? 'rgba(255,255,255,0.08)' : 'rgba(180,120,40,0.15)',
                boxShadow: d ? 'none' : '0 2px 12px rgba(140,80,20,0.08)',
              }}>
              <div className={`text-center transition-colors ${d ? 'text-white/25 group-hover:text-white/40' : 'text-stone-300 group-hover:text-stone-400'}`}>
                <ImageIcon size={40} className="mx-auto mb-3 opacity-50" />
                <div className="text-sm font-medium">{lang === 'en' ? 'Company photo coming soon' : '公司照片即将更新'}</div>
                <div className="text-xs mt-1 opacity-60">{lang === 'en' ? 'Drop images into /public/images/' : '将图片放入 /public/images/'}</div>
              </div>
              <div className="absolute top-0 left-0 w-12 h-12 border-t-2 border-l-2 border-orange-500/30 rounded-tl-3xl" />
              <div className="absolute bottom-0 right-0 w-12 h-12 border-b-2 border-r-2 border-blue-500/30 rounded-br-3xl" />
            </motion.div>

            <div className="flex items-center gap-3 rounded-2xl px-5 py-3.5 border transition-colors duration-300"
              style={{
                backgroundColor: d ? 'rgba(15,32,64,0.4)' : 'rgba(255,252,242,0.95)',
                borderColor: d ? 'rgba(255,255,255,0.08)' : 'rgba(180,120,40,0.15)',
              }}>
              <div className="relative flex h-3 w-3">
                <span className="ping-slow absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex h-3 w-3 rounded-full bg-green-500" />
              </div>
              <span className={`text-sm ${d ? 'text-white/50' : 'text-stone-600'}`}>
                88-H, Jln Kampung Pisang, Kampung Pisang, 11500 Ayer Itam, Pulau Pinang
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
