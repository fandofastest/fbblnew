import type { Metadata } from 'next'
import './globals.css'
import Layout from '@/components/Layout'
import { siteMetadata } from '@/lib/metadata'
import { Inter } from 'next/font/google'
import OrgJsonLd from '@/components/OrgJsonLd'
import WhatsAppButton from '@/components/WhatsAppButton'

export const metadata: Metadata = siteMetadata

const inter = Inter({ subsets: ['latin'], weight: ['400','500','600','700'], display: 'swap' })

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en-GB">
      <body className={`${inter.className} antialiased`}>
        <Layout>{children}</Layout>
        <OrgJsonLd />
        <WhatsAppButton />
      </body>
    </html>
  )
}
