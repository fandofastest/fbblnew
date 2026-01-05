import Script from 'next/script'

export default function OrgJsonLd() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'FOOD AND BEVERAGE BRANDS LIMITED',
    legalName: 'FOOD AND BEVERAGE BRANDS LIMITED',
    url: 'https://example.com',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Windsor House, Cornwall Road',
      addressLocality: 'Harrogate',
      addressCountry: 'United Kingdom',
      postalCode: 'HG1 2PW'
    },
    foundingDate: '2018-05-29',
    identifier: '11386094',
    areaServed: 'GB',
    sameAs: []
  }

  return (
    <Script id="org-json-ld" type="application/ld+json" strategy="afterInteractive">
      {JSON.stringify(jsonLd)}
    </Script>
  )
}
