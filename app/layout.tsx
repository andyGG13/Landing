import type { Metadata, Viewport } from 'next'
import { Geist } from 'next/font/google'
import { Bricolage_Grotesque } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const geist = Geist({ 
  subsets: ["latin"],
  variable: '--font-geist',
})

const bricolage = Bricolage_Grotesque({ 
  subsets: ["latin"],
  variable: '--font-bricolage',
})

export const metadata: Metadata = {
  title: 'Daniel Koch · Webdesign Regensburg | Mehr Kunden durch professionelle Websites',
  description: 'Ich baue lokalen Businesses in Regensburg Websites die Ihr Telefon öfter klingeln lassen. Fertig in 7 Tagen. Kostenlose Demo vorab.',
  keywords: ['Webdesign', 'Regensburg', 'Website', 'Webdesigner', 'lokale Unternehmen'],
  authors: [{ name: 'Daniel Koch' }],
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#0A1628',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="de">
      <body className={`${geist.variable} ${bricolage.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
