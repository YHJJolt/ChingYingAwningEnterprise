'use client'

import { useEffect, useRef } from 'react'
import type { Theme } from '@/app/page'

// Light mode: warm amber/orange tones on cream bg
const LIGHT_HUES: [number,number,number][] = [
  [180,  80,  20],  // deep amber
  [234,  88,  12],  // vivid orange
  [160,  50,  10],  // burnt sienna
  [200, 130,  30],  // golden amber
]
// Dark mode: bright particles on dark bg
const DARK_HUES: [number,number,number][] = [
  [249, 115, 22],
  [59,  130, 246],
  [99,  102, 241],
  [200, 200, 255],
]

interface Particle { x:number; y:number; vx:number; vy:number; r:number; hue:number }
interface Star { x:number; y:number; angle:number; speed:number; life:number; maxLife:number }

export default function Background({ theme }: { theme: Theme }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const themeRef = useRef(theme)
  themeRef.current = theme

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let raf: number
    let particles: Particle[] = []
    let stars: Star[] = []
    let W = 0, H = 0
    const mouse = { x: -9999, y: -9999 }

    const resize = () => {
      W = canvas.width  = window.innerWidth
      H = canvas.height = window.innerHeight
      init()
    }

    const init = () => {
      const count = Math.max(40, Math.min(80, Math.floor((W * H) / 14000)))
      particles = Array.from({ length: count }, () => ({
        x:   Math.random() * W,
        y:   Math.random() * H,
        vx:  (Math.random() - 0.5) * 0.55,
        vy:  (Math.random() - 0.5) * 0.55,
        r:   Math.random() * 2.8 + 1.2,
        hue: Math.floor(Math.random() * 4),
      }))
    }

    const spawnStar = () => {
      const edge = Math.floor(Math.random() * 4)
      let x = 0, y = 0
      if (edge === 0) { x = Math.random() * W; y = 0 }
      else if (edge === 1) { x = W; y = Math.random() * H }
      else if (edge === 2) { x = Math.random() * W; y = H }
      else { x = 0; y = Math.random() * H }
      const angle = Math.atan2(H/2 - y, W/2 - x) + (Math.random() - 0.5) * 1.2
      const life = 60 + Math.random() * 60
      stars.push({ x, y, angle, speed: 4 + Math.random() * 5, life, maxLife: life })
    }

    let frame = 0

    const draw = () => {
      const isDark = themeRef.current === 'dark'
      const HUES = isDark ? DARK_HUES : LIGHT_HUES
      const particleAlpha = isDark ? 0.75 : 0.70
      const lineAlpha     = isDark ? 0.30 : 0.28
      const glowAlpha     = isDark ? 0.07 : 0.12

      ctx.clearRect(0, 0, W, H)
      frame++

      if (frame % 180 === 0 && Math.random() < 0.6) spawnStar()

      // Shooting stars
      stars = stars.filter(s => s.life > 0)
      for (const s of stars) {
        const progress = 1 - s.life / s.maxLife
        const alpha = Math.sin(progress * Math.PI) * (isDark ? 0.7 : 0.5)
        const tailLen = 60 + progress * 80
        const tx = s.x - Math.cos(s.angle) * tailLen
        const ty = s.y - Math.sin(s.angle) * tailLen
        const grad = ctx.createLinearGradient(tx, ty, s.x, s.y)
        grad.addColorStop(0, 'rgba(255,255,255,0)')
        grad.addColorStop(1, isDark ? `rgba(255,200,120,${alpha})` : `rgba(249,115,22,${alpha})`)
        ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(s.x, s.y)
        ctx.strokeStyle = grad; ctx.lineWidth = 1.5; ctx.stroke()
        ctx.beginPath(); ctx.arc(s.x, s.y, 1.5, 0, Math.PI * 2)
        ctx.fillStyle = isDark ? `rgba(255,220,150,${alpha})` : `rgba(249,115,22,${alpha})`
        ctx.fill()
        s.x += Math.cos(s.angle) * s.speed
        s.y += Math.sin(s.angle) * s.speed
        s.life--
      }

      // Particles
      for (const p of particles) {
        p.x += p.vx; p.y += p.vy
        if (p.x < -10) p.x = W + 10
        if (p.x > W + 10) p.x = -10
        if (p.y < -10) p.y = H + 10
        if (p.y > H + 10) p.y = -10
        const dx = p.x - mouse.x, dy = p.y - mouse.y
        const dSq = dx*dx + dy*dy
        if (dSq < 14400) {
          const d = Math.sqrt(dSq)
          const f = (120 - d) / 120 * 0.06
          p.vx += dx/d*f; p.vy += dy/d*f
        }
        const spd = Math.sqrt(p.vx*p.vx + p.vy*p.vy)
        if (spd > 1.1) { p.vx *= 1.1/spd; p.vy *= 1.1/spd }
        const [r,g,b] = HUES[p.hue % HUES.length]
        // Glow halo
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 2.8, 0, Math.PI*2)
        ctx.fillStyle = `rgba(${r},${g},${b},${glowAlpha})`; ctx.fill()
        // Core dot
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI*2)
        ctx.fillStyle = `rgba(${r},${g},${b},${particleAlpha})`; ctx.fill()
      }

      // Lines
      const LINK_SQ = 150 * 150
      for (let i = 0; i < particles.length; i++) {
        for (let j = i+1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const dSq = dx*dx + dy*dy
          if (dSq < LINK_SQ) {
            const a = (1 - dSq/LINK_SQ) * lineAlpha
            const [r,g,b] = HUES[particles[i].hue % HUES.length]
            ctx.beginPath()
            ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(particles[j].x, particles[j].y)
            ctx.strokeStyle = `rgba(${r},${g},${b},${a})`
            ctx.lineWidth = 1.2; ctx.stroke()
          }
        }
      }

      raf = requestAnimationFrame(draw)
    }

    const onMove  = (e: MouseEvent) => { mouse.x = e.clientX; mouse.y = e.clientY }
    const onLeave = () => { mouse.x = -9999; mouse.y = -9999 }

    resize(); draw()
    window.addEventListener('resize', resize)
    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseleave', onLeave)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseleave', onLeave)
    }
  }, [])

  const bg = theme === 'dark' ? '#030d1f' : '#FDF8F0'

  return (
    <>
      <div className="fixed inset-0 transition-colors duration-500" style={{ zIndex: 0, backgroundColor: bg }} />
      <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none transition-opacity duration-500" style={{ zIndex: 0 }} />
    </>
  )
}
