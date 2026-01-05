       import type { Metadata } from 'next'

const COMPANY_NAME = 'FOOD AND BEVERAGE BRANDS LIMITED'
function getSiteUrl() {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL
  if (explicit) return explicit
  const vercel = process.env.VERCEL_URL
  if (vercel) {
    // VERCEL_URL is like my-app.vercel.app (no protocol)
    const withProtocol = vercel.startsWith('http') ? vercel : `https://${vercel}`
    return withProtocol
  }
  return 'http://localhost:3000'
}
const SITE_URL = getSiteUrl()

export const siteMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: COMPANY_NAME,
    template: `%s | ${COMPANY_NAME}`,
  },
  description:
    'A UK private limited company (by shares) focused on representation and distribution support for food and beverage brands.',
  applicationName: COMPANY_NAME,
  verification: {
    google: 'AXQk3jldeLZ__J_UbFY1blceGWUMkSr4JedZRY7ka3U',
  },
  openGraph: {
    title: COMPANY_NAME,
    description:
      'A UK private limited company (by shares) focused on representation and distribution support for food and beverage brands.',
    url: '/',
    siteName: COMPANY_NAME,
    locale: 'en_GB',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: COMPANY_NAME,
    description:
      'A UK private limited company (by shares) focused on representation and distribution support for food and beverage brands.',
  },
  icons: {
    icon: [
      { url: '/favicon.svg', rel: 'icon', type: 'image/svg+xml' },
      { url: '/favicon.ico', rel: 'icon' },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: '/',
  },
}
