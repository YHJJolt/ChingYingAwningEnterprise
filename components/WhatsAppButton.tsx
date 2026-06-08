'use client'

import { MessageCircle } from 'lucide-react'
import type { Lang } from '@/lib/translations'

interface WhatsAppButtonProps {
  lang: Lang
}

export default function WhatsAppButton({ lang }: WhatsAppButtonProps) {
  const tooltip = lang === 'en' ? 'Chat with us' : '立即联系'

  return (
    <a
      href="https://wa.me/60126010705"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-green-500 hover:bg-green-600 rounded-full flex items-center justify-center shadow-xl shadow-green-500/40 hover:shadow-green-500/60 transition-all duration-200 hover:scale-110 group"
    >
      <MessageCircle size={26} className="text-white" />
      {/* Tooltip */}
      <span className="absolute right-16 bg-slate-900 text-white text-xs px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap pointer-events-none shadow-lg">
        {tooltip}
      </span>
    </a>
  )
}
