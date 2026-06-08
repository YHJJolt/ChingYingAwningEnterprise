'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ZoomIn, X, ImageIcon } from 'lucide-react'
import type { Lang } from '@/lib/translations'
import type { Theme } from '@/app/page'

interface Props { lang: Lang; theme: Theme }

// ── Material definitions ─────────────────────────────────────────────
const MATERIALS = {
  en: [
    { id: 'awning',      label: 'Default Awning' },
    { id: 'pumetal',     label: 'P.U. Metal' },
    { id: 'polycarbon',  label: 'Polycarbonate' },
  ],
  zh: [
    { id: 'awning',      label: '标准遮阳棚' },
    { id: 'pumetal',     label: 'P.U. Metal' },
    { id: 'polycarbon',  label: '聚碳酸酯板' },
  ],
}

// Colour palettes — based on Astino colour chart (Colour1) and JCM Polycarbonate brochure (Colour2)
// texture: 'embossed' = sparkly grain (JCE series), 'matte' = soft grain (JCM series), undefined = flat solid
const PALETTES: Record<string, { hex: string; name: string; texture?: 'embossed' | 'matte' }[]> = {
  awning: [
    { hex: '#2A2A28', name: 'Volcanic Grey N17000' },
    { hex: '#8A8A88', name: 'Pearl Grey N10000' },
    { hex: '#3C3028', name: 'Charcoal Brown N16000' },
    { hex: '#E8C000', name: 'Royal Yellow N13000' },
    { hex: '#F0EDE0', name: 'Off White N11000' },
    { hex: '#F0EEE4', name: 'Lily White N14000' },
    { hex: '#C8B898', name: 'Safari Beige N5000' },
    { hex: '#E8905C', name: 'Melon Orange N12000' },
    { hex: '#1A8040', name: 'Tropical Green N2000' },
    { hex: '#156830', name: 'Tropical Green N9000' },
    { hex: '#A03020', name: 'Brick Red N6000' },
    { hex: '#6A1820', name: 'Caldura Red N15000' },
    { hex: '#4870A0', name: 'Horizon Blue N7000' },
    { hex: '#1A2D5A', name: 'Fina Blue N9000' },
    { hex: '#C8CCC8', name: 'Aluzinc N4000' },
    { hex: '#C8CED2', name: 'GI',        texture: 'embossed' },
    { hex: '#4A88B8', name: 'Realzinc',  texture: 'embossed' },
    { hex: '#D0D2CC', name: 'Zincalume', texture: 'embossed' },
  ],
  carbon: [
    { hex: '#181818', name: 'Near Black' },
    { hex: '#383838', name: 'Dark Charcoal' },
    { hex: '#3C1810', name: 'Dark Chocolate' },
    { hex: '#1A4020', name: 'Hunter Green' },
    { hex: '#1F3A6E', name: 'Navy Blue' },
    { hex: '#684858', name: 'Dark Mauve' },
    { hex: '#7A1818', name: 'Caldura Red' },
    { hex: '#4A3020', name: 'Espresso' },
    { hex: '#2A3828', name: 'Deep Forest' },
    { hex: '#1A2840', name: 'Midnight Blue' },
    { hex: '#3A3030', name: 'Dark Mocha' },
    { hex: '#282828', name: 'Graphite' },
  ],
  pumetal: [
    { hex: '#F0F0F0', name: 'White' },
    { hex: '#E8E8D8', name: 'Off White' },
    { hex: '#D8D8C8', name: 'Cream' },
    { hex: '#C4C4BC', name: 'Zincalume' },
    { hex: '#B8B8B0', name: 'Pearl Silver' },
    { hex: '#A0A0A0', name: 'Light Silver' },
    { hex: '#909090', name: 'Cement Grey' },
    { hex: '#787870', name: 'Trolzinc' },
    { hex: '#684858', name: 'Dark Mauve' },
    { hex: '#C47840', name: 'Terra Orange' },
    { hex: '#1A4020', name: 'Hunter Green' },
    { hex: '#1F3A6E', name: 'Navy Blue' },
  ],
  polycarbon: [
    { hex: '#1A3CB8', name: 'JCE-DB201 Blue',          texture: 'embossed' },
    { hex: '#6E5C40', name: 'JCE-BR202 Bronze',         texture: 'embossed' },
    { hex: '#00B060', name: 'JCE-GN203 Green',          texture: 'embossed' },
    { hex: '#D0D8D0', name: 'JCE-CL204 Clear',          texture: 'embossed' },
    { hex: '#18B8D0', name: 'JCE-AQ205 Aqua Blue',      texture: 'embossed' },
    { hex: '#3A3A3A', name: 'JCE-GY208 Grey',           texture: 'embossed' },
    { hex: '#E8C000', name: 'JCE-YL206 Yellow',         texture: 'embossed' },
    { hex: '#CC1C1C', name: 'JCE-RD207 Red',            texture: 'embossed' },
    { hex: '#A8A89A', name: 'JCE-SB212 Silver Bronze',  texture: 'embossed' },
    { hex: '#1848CC', name: 'JCS-BL101 Blue' },
    { hex: '#6E6820', name: 'JCS-BR102 Bronze' },
    { hex: '#00A840', name: 'JCS-GN103 Green' },
    { hex: '#F0F0F0', name: 'JCS-CL104 Clear' },
    { hex: '#4A2A18', name: 'JCM-MB302 Bronze' },
    { hex: '#28B870', name: 'JCM-MG303 Green' },
  ],
}

const DESCRIPTIONS = {
  en: {
    awning:  'Astino premium roofing sheets offering a wide range of colours across the Cahaya, Cahaya Plus, and Primero series. Features thermal efficiency, termite-proof protection, hi-tech production, and comes with manufacturer warranty. Suitable for residential homes, shopfronts, and commercial properties.',
    carbon:  'Ala Carbon material offers a premium dark-toned finish with excellent durability. Ideal for modern industrial and contemporary architectural styles.',
    pumetal: 'P.U. Metal provides a sleek metallic finish with superior weather resistance. Perfect for factories, warehouses, and modern commercial buildings.',
    polycarbon: 'JCM Polycarbonate Sheets are a premium roofing material ideal for canopies, skylights, and covered walkways. UV-protected with 100% Bayer raw material — blocks up to 99% of ultraviolet radiation to keep the area underneath cooler. 250× stronger than regular glass yet 50% lighter, making it safe, easy to install, and long-lasting. Weather resistant, thermally insulating, eco-friendly, and comes with warranty quality assurance. Available in thicknesses from 1mm to 25mm.',
  },
  zh: {
    awning:  'Astino 优质屋顶板提供丰富的颜色选择，涵盖 Cahaya、Cahaya Plus 及 Primero 系列。具备隔热效能、防白蚁保护及高科技生产工艺，并附有制造商质保。适用于住宅、店面及商业物业。',
    carbon:  'Ala Carbon 材料提供高端深色调饰面，耐用性卓越，适合现代工业及当代建筑风格。',
    pumetal: 'P.U. Metal 提供光滑的金属饰面，具有优异的防风雨性能，非常适合工厂、仓库和现代商业建筑。',
    polycarbon: 'JCM 聚碳酸酯板是顶棚、天窗及遮盖走道的优质屋顶材料。采用 100% 拜耳原料，具备紫外线防护，可阻隔高达 99% 的紫外线，有效隔热降温。强度是普通玻璃的 250 倍，重量却轻 50%，安全、易安装、经久耐用。防风雨、隔热节能、环保，并附质量保证。厚度可选 1mm 至 25mm。',
  },
}

const copy = {
  en: { heading: 'Available Colour Options', zoom: 'Click to enlarge', placeholder: 'Colour chart photo coming soon', comingSoon: 'Image coming soon — colour swatches below are for reference' },
  zh: { heading: '可选颜色一览', zoom: '点击放大', placeholder: '颜色卡照片即将更新', comingSoon: '图片即将更新，以下色板仅供参考' },
}

// Which material IDs have a real photo already
const HAS_IMAGE: Record<string, string | null> = {
  awning:      '/images/colours/Colour1.jpeg',
  carbon:      null,
  pumetal:     null,
  polycarbon:  '/images/colours/Colour2.jpeg',
}

export default function ColorOptions({ lang, theme }: Props) {
  const t   = copy[lang]
  const d   = theme === 'dark'
  const mats = MATERIALS[lang]
  const desc = DESCRIPTIONS[lang]

  const [active, setActive]   = useState('awning')
  const [lightbox, setLightbox] = useState<string | null>(null)

  const palette = PALETTES[active] ?? []
  const imgSrc  = HAS_IMAGE[active]
  const isLight = !d

  // SVG filter IDs for polycarbonate textures
  const FILTER_EMBOSSED = 'pc-embossed'
  const FILTER_MATTE    = 'pc-matte'

  return (
    <section className="py-32 relative overflow-hidden transition-colors duration-500"
      style={{ backgroundColor: d ? 'rgba(3,13,31,0.22)' : 'rgba(253,242,215,0.55)' }}>

      {/* Hidden SVG filters for polycarbonate textures */}
      <svg style={{ position: 'absolute', width: 0, height: 0 }} aria-hidden="true">
        <defs>
          {/* Embossed — high-freq sparkly grain */}
          <filter id={FILTER_EMBOSSED} x="0%" y="0%" width="100%" height="100%">
            <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="4" stitchTiles="stitch" result="noise" />
            <feColorMatrix type="saturate" values="0" in="noise" result="grayNoise" />
            <feBlend in="SourceGraphic" in2="grayNoise" mode="overlay" result="blended" />
            <feComposite in="blended" in2="SourceGraphic" operator="in" />
          </filter>
          {/* Matte — low-freq soft grain */}
          <filter id={FILTER_MATTE} x="0%" y="0%" width="100%" height="100%">
            <feTurbulence type="fractalNoise" baseFrequency="0.55" numOctaves="3" stitchTiles="stitch" result="noise" />
            <feColorMatrix type="saturate" values="0" in="noise" result="grayNoise" />
            <feBlend in="SourceGraphic" in2="grayNoise" mode="soft-light" result="blended" />
            <feComposite in="blended" in2="SourceGraphic" operator="in" />
          </filter>
        </defs>
      </svg>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">

        {/* ── H1 Header ─────────────────────────────────────────────── */}
        <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="text-center mb-10">
          <span className="inline-block text-orange-500 text-xs font-black uppercase tracking-[0.25em] mb-4">
            {lang === 'en' ? 'Materials & Colours' : '材料与颜色'}
          </span>
          <h2 className={`text-4xl sm:text-5xl lg:text-6xl font-black leading-tight ${d ? 'text-white' : 'text-stone-900'}`}>
            {t.heading}
          </h2>
        </motion.div>

        {/* ── Material tabs ──────────────────────────────────────────── */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.15 }}
          className="flex flex-wrap justify-center gap-3 mb-14">
          {mats.map(mat => {
            const isActive = active === mat.id
            return (
              <button key={mat.id} onClick={() => setActive(mat.id)}
                className="relative px-6 py-2.5 rounded-full text-sm font-bold transition-all duration-200"
                style={{
                  backgroundColor: isActive
                    ? '#f97316'
                    : d ? 'rgba(255,255,255,0.06)' : 'rgba(180,120,40,0.08)',
                  color: isActive ? '#ffffff' : d ? 'rgba(255,255,255,0.55)' : '#78583A',
                  border: `1.5px solid ${isActive ? '#f97316' : d ? 'rgba(255,255,255,0.10)' : 'rgba(180,120,40,0.18)'}`,
                  boxShadow: isActive ? '0 4px 14px rgba(249,115,22,0.35)' : 'none',
                }}>
                {mat.label}
                {isActive && (
                  <motion.span layoutId="tab-pill"
                    className="absolute inset-0 rounded-full"
                    style={{ backgroundColor: '#f97316', zIndex: -1 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }} />
                )}
              </button>
            )
          })}
        </motion.div>

        {/* ── Tab content ────────────────────────────────────────────── */}
        <AnimatePresence mode="wait">
          <motion.div key={active}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="grid lg:grid-cols-2 gap-12 items-center">

            {/* Image / placeholder */}
            {imgSrc ? (
              <div className="relative group cursor-pointer" onClick={() => setLightbox(imgSrc)}>
                <img src={imgSrc} alt="Colour chart"
                  className="w-full object-contain transition-transform duration-500 group-hover:scale-105" />
              </div>
            ) : (
            <div className="rounded-3xl overflow-hidden border flex items-center"
              style={{
                minHeight: '320px',
                backgroundColor: d ? 'rgba(15,32,64,0.45)' : 'rgba(255,252,242,0.90)',
                border: `1px solid ${d ? 'rgba(255,255,255,0.08)' : 'rgba(180,120,40,0.14)'}`,
              }}>
                <div className="flex flex-col items-center justify-center gap-4 p-12" style={{ minHeight: '320px' }}>
                  <ImageIcon size={48} className={d ? 'text-white/15' : 'text-stone-300'} />
                  <p className={`text-sm text-center leading-relaxed max-w-xs ${d ? 'text-white/30' : 'text-stone-400'}`}>
                    {t.comingSoon}
                  </p>
                </div>
            </div>
            )}

            {/* Swatches + description */}
            <div className="space-y-8">
              {/* Material name */}
              <div>
                <h3 className={`text-2xl font-black mb-2 ${d ? 'text-white' : 'text-stone-900'}`}>
                  {mats.find(m => m.id === active)?.label}
                </h3>
                <p className={`text-base leading-relaxed ${d ? 'text-white/55' : 'text-stone-500'}`}>
                  {desc[active as keyof typeof desc]}
                </p>
              </div>

              {/* Colour swatches grid */}
              <div>
                <div className={`text-xs font-bold uppercase tracking-widest mb-4 ${d ? 'text-white/35' : 'text-stone-400'}`}>
                  {lang === 'en' ? 'Available Colours' : '可选颜色'}
                </div>
                <div className="grid grid-cols-6 gap-3">
                  {palette.map((c, i) => (
                    <motion.div key={c.hex}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.03, duration: 0.35, type: 'spring', stiffness: 200 }}
                      className="group relative cursor-default"
                      title={c.name}>
                      {/* Swatch */}
                      <div className="w-full aspect-square rounded-xl border-2 shadow-sm transition-transform duration-200 group-hover:scale-110 group-hover:shadow-md"
                        style={{
                          backgroundColor: c.hex,
                          borderColor: d ? 'rgba(255,255,255,0.12)' : 'rgba(160,100,30,0.20)',
                          filter: c.texture === 'embossed'
                            ? `url(#${FILTER_EMBOSSED})`
                            : c.texture === 'matte'
                            ? `url(#${FILTER_MATTE})`
                            : undefined,
                        }} />
                      {/* Name tooltip */}
                      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 rounded-lg text-xs font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10"
                        style={{
                          backgroundColor: d ? 'rgba(255,255,255,0.92)' : 'rgba(60,30,10,0.90)',
                          color: d ? '#0f172a' : '#ffffff',
                        }}>
                        {c.name}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Enquire prompt */}
              <p className={`text-xs italic ${d ? 'text-white/25' : 'text-stone-400'}`}>
                {lang === 'en'
                  ? '* Colours shown are for reference. WhatsApp us to see physical samples.'
                  : '* 所显示颜色仅供参考，请通过 WhatsApp 联系我们查看实物样品。'}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ backgroundColor: 'rgba(0,0,0,0.92)' }} onClick={() => setLightbox(null)}>
          <motion.img initial={{ scale: 0.85, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.25 }} src={lightbox} alt="Colour chart"
            className="max-w-full max-h-[90vh] rounded-2xl shadow-2xl object-contain"
            onClick={e => e.stopPropagation()} />
          <button className="absolute top-6 right-6 text-white/60 hover:text-white transition-colors"
            onClick={() => setLightbox(null)}><X size={28} /></button>
        </motion.div>
      )}
    </section>
  )
}
