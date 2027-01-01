import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Toaster } from '@/components/ui/sonner'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
})

export const metadata: Metadata = {
  title: "Scheduling | POSTCABINETS",
  description: "Publish a booking page and let people pick a time. 予約ページを公開し、相手に日時を選んでもらうアプリです。",
  openGraph: {
    title: "Scheduling",
    description: "Publish a booking page and let people pick a time. 予約ページを公開し、相手に日時を選んでもらうアプリです。",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ja" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        {children}
        <Toaster position="bottom-right" />
      </body>
    </html>
  )
}
