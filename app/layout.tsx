import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from 'next'
import { Poppins } from 'next/font/google'
import './globals.css'

const poppins = Poppins({ 
  subsets: ['latin'], 
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: '--font-poppins'
})

export const metadata: Metadata = {
  title: 'Olukoju BestChoice - Social Media Strategist',
  description: 'I turn scrolls into sales. Professional social media strategy and management for beauty, food, real-estate & personal brands.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://api.fontshare.com/v2/css?f[]=satoshi@400,500,700&display=swap" rel="stylesheet" />
      </head>
      <body className={`${poppins.variable} font-satoshi bg-gray-50 dark:bg-gray-900`}>
        {children}
      <Analytics />

      </body>
    </html>
  )
}