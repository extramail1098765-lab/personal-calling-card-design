import type { Metadata, Viewport } from 'next'
import { Geist, Playfair_Display } from 'next/font/google'
import './globals.css'

const geist = Geist({ subsets: ['latin'], variable: '--font-geist' })
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair' })

export const metadata: Metadata = {
  title: 'Stephanie Jim',
  description: 'Stephanie Jim — student and marketing at Post University.',
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#641b36',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="bg-background">
      <body className={`${geist.variable} ${playfair.variable} font-sans antialiased`}>{children}</body>
    </html>
  )
}
