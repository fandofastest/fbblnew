"use client"

import * as React from 'react'

function buildWaUrl(phone?: string, text?: string) {
  if (!phone) return ''
  const clean = phone.replace(/[^0-9]/g, '')
  const params = text ? `?text=${encodeURIComponent(text)}` : ''
  return `https://wa.me/${clean}${params}`
}

export default function WhatsAppButton() {
  const phone = process.env.NEXT_PUBLIC_WA_NUMBER
  const defaultText = process.env.NEXT_PUBLIC_WA_TEXT || 'Hello, I would like to make an enquiry.'
  const href = React.useMemo(() => buildWaUrl(phone, defaultText), [phone, defaultText])

  if (!href) return null

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-50 inline-flex items-center gap-2 rounded-full bg-green-500 px-4 py-3 text-white shadow-lg hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-green-600"
    >
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" className="h-5 w-5" fill="currentColor" aria-hidden="true">
        <path d="M19.11 17.51c-.3-.16-1.72-.9-1.99-1s-.46-.16-.66.16-.76 1-.93 1.22-.34.24-.63.08a7.85 7.85 0 0 1-2.34-1.44A8.85 8.85 0 0 1 9.9 14c-.16-.28 0-.43.12-.59s.28-.34.42-.52a2 2 0 0 0 .28-.48.52.52 0 0 0 0-.5c0-.14-.66-1.59-.9-2.2s-.48-.5-.66-.5h-.56a1.08 1.08 0 0 0-.78.36 3.24 3.24 0 0 0-1 2.4 5.59 5.59 0 0 0 1.16 3 12.78 12.78 0 0 0 4.86 4.64 15.7 15.7 0 0 0 1.52.7 3.64 3.64 0 0 0 1.68.11 2.74 2.74 0 0 0 1.8-1.26 2.27 2.27 0 0 0 .16-1.26c-.08-.08-.26-.16-.56-.32z"/>
        <path d="M26.7 5.3A13.5 13.5 0 0 0 3.84 22.48L2 30l7.7-1.86A13.5 13.5 0 0 0 26.7 5.3zm-5.72 19.44a11.2 11.2 0 0 1-5.39 1.44 11.4 11.4 0 0 1-4.85-1.08l-.35-.16-4.57 1.1 1.08-4.45-.18-.36A11.2 11.2 0 1 1 26 10.8a11.22 11.22 0 0 1-5.02 13.94z"/>
      </svg>
      <span className="hidden sm:inline">Chat</span>
    </a>
  )
}
