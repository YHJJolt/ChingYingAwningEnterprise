'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Sun, Moon } from 'lucide-react'
import type { Lang } from '@/lib/translations'
import type { Theme } from '@/app/page'
import translations from '@/lib/translations'

interface NavbarProps {
  lang: Lang
  setLang: (l: Lang) => void
  theme: Theme
  setTheme: (t: Theme) => void
}

export default function Navbar({ lang, setLang, theme, setTheme }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const t = translations[lang].nav
  const isDark = theme === 'dark'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    { label: t.home,     href: '#home' },
    { label: t.services, href: '#services' },
    { label: t.about,    href: '#about' },
    { label: t.gallery,  href: '#gallery' },
    { label: t.contact,  href: '#contact' },
  ]

  // ── Light mode: always frosted white, dark text ──────────────────
  // ── Dark mode:  transparent until scrolled, then dark glass ─────
  const navBg = isDark
    ? scrolled ? 'rgba(3,13,31,0.92)' : 'transparent'
    : scrolled ? 'rgba(250,235,205,0.97)' : 'rgba(250,235,205,0.82)'

  const navBlur   = isDark ? (scrolled ? 'blur(16px)' : 'none') : 'blur(16px)'
  const navBorder = isDark
    ? scrolled ? '1px solid rgba(255,255,255,0.08)' : 'none'
    : `1px solid ${scrolled ? 'rgba(180,120,40,0.18)' : 'rgba(180,120,40,0.10)'}`
  const navShadow = !isDark && scrolled ? '0 1px 12px rgba(0,0,0,0.08)' : 'none'

  const linkCls = isDark
    ? 'text-white/75 hover:text-orange-400'
    : 'text-stone-600 hover:text-orange-500'

  const logoText = isDark ? 'text-white' : 'text-stone-900'

  const controlCls = isDark
    ? 'bg-white/8 border-white/15 hover:bg-white/15 text-white/80'
    : 'bg-amber-50 border-amber-200 hover:border-orange-400 text-stone-600'

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] }}
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-400"
      style={{ backgroundColor: navBg, backdropFilter: navBlur, borderBottom: navBorder, boxShadow: navShadow }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">

          {/* Logo */}
          <a href="#home" className="flex items-center gap-3">
            <div className="relative w-9 h-9">
              <div className="absolute inset-0 bg-orange-500 rounded-xl rotate-6 opacity-30" />
              <div className="relative w-9 h-9 rounded-xl flex items-center justify-center" style={{ backgroundColor: '#0a1628' }}>
                <span className="text-white font-black text-sm">CY</span>
              </div>
            </div>
            <div>
              <div className={`font-bold text-sm leading-tight transition-colors duration-300 ${logoText}`}>Ching Ying</div>
              <div className="text-orange-500 text-xs font-semibold">Awning Enterprise</div>
            </div>
          </a>

          {/* Desktop links */}
          <div className="hidden lg:flex items-center gap-8">
            {links.map(link => (
              <a key={link.href} href={link.href}
                className={`text-sm font-medium transition-colors duration-200 ${linkCls}`}>
                {link.label}
              </a>
            ))}
          </div>

          {/* Controls */}
          <div className="flex items-center gap-2">
            {/* Theme toggle */}
            <button
              onClick={() => setTheme(isDark ? 'light' : 'dark')}
              className={`w-9 h-9 rounded-full flex items-center justify-center border transition-all duration-200 ${controlCls} ${isDark ? 'text-yellow-300' : ''}`}
              aria-label="Toggle theme"
            >
              {isDark ? <Sun size={15} /> : <Moon size={15} />}
            </button>

            {/* Language toggle */}
            <button
              onClick={() => setLang(lang === 'en' ? 'zh' : 'en')}
              className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold border transition-all duration-200 ${controlCls}`}
            >
              <span className={lang === 'en' ? 'text-orange-500' : isDark ? 'text-white/40' : 'text-slate-400'}>EN</span>
              <span className={isDark ? 'text-white/25' : 'text-slate-300'}>|</span>
              <span className={lang === 'zh' ? 'text-orange-500' : isDark ? 'text-white/40' : 'text-slate-400'}>中文</span>
            </button>

            {/* Mobile menu */}
            <button
              className={`lg:hidden p-1 transition-colors ${isDark ? 'text-white/70 hover:text-white' : 'text-slate-600 hover:text-slate-900'}`}
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden overflow-hidden"
            style={{
              backgroundColor: isDark ? 'rgba(3,13,31,0.97)' : 'rgba(250,235,205,0.98)',
              backdropFilter: 'blur(16px)',
              borderTop: isDark ? '1px solid rgba(255,255,255,0.08)' : '1px solid rgba(180,120,40,0.14)',
            }}
          >
            <div className="px-4 py-3">
              {links.map(link => (
                <a key={link.href} href={link.href}
                  className={`block text-sm font-medium py-3 border-b last:border-0 transition-colors ${
                    isDark
                      ? 'text-white/60 hover:text-orange-400 border-white/5'
                      : 'text-stone-600 hover:text-orange-500 border-amber-100'
                  }`}
                  onClick={() => setMenuOpen(false)}>
                  {link.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
