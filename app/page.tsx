'use client'

import { useState } from 'react'
import type { Lang } from '@/lib/translations'
import Background from '@/components/Background'
import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Services from '@/components/Services'
import About from '@/components/About'
import Gallery from '@/components/Gallery'
import ColorOptions from '@/components/ColorOptions'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'
import WhatsAppButton from '@/components/WhatsAppButton'

export type Theme = 'light' | 'dark'

export default function Home() {
  const [lang, setLang] = useState<Lang>('en')
  const [theme, setTheme] = useState<Theme>('light')

  return (
    <>
      <Background theme={theme} />
      <div className="relative" style={{ zIndex: 1 }}>
        <Navbar lang={lang} setLang={setLang} theme={theme} setTheme={setTheme} />
        <Hero lang={lang} theme={theme} />
        <Services lang={lang} theme={theme} />
        <About lang={lang} theme={theme} />
        <Gallery lang={lang} theme={theme} />
        <ColorOptions lang={lang} theme={theme} />
        <Contact lang={lang} theme={theme} />
        <Footer lang={lang} theme={theme} />
        <WhatsAppButton lang={lang} />
      </div>
    </>
  )
}
