import type { Metadata } from 'next'
import { Plus_Jakarta_Sans } from 'next/font/google'
import './globals.css'

const font = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Ching Ying Awning Enterprise | Penang',
  description:
    'Professional awning and roof works for homes, apartments, factories, and warehouses in Penang, Malaysia. Metal works, welding, aluminium gates.',
  keywords: 'awning, roofing, penang, ayer itam, metal works, welding, aluminium gates, 遮阳棚, 槟城',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        {/* Always start at the top on page load/refresh */}
        <script dangerouslySetInnerHTML={{ __html: 'history.scrollRestoration="manual";window.scrollTo(0,0);' }} />
      </head>
      <body className={`${font.variable} font-sans antialiased`}>{children}</body>
    </html>
  )
}
