"use client"

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import * as React from 'react'

type NavItem = { href?: string; label: string; children?: { href: string; label: string }[] }

const nav: NavItem[] = [
  { href: '/', label: 'Home' },
  { href: '/what-we-do', label: 'What We Do' },
  { href: '/how-we-work', label: 'How We Work' },
  {
    label: 'Company',
    children: [
      { href: '/about', label: 'About Us' },
      { href: '/business', label: 'Business Activities' },
      { href: '/company', label: 'Company Information' },
    ],
  },
  { href: '/contact', label: 'Contact' },
]

export default function Header() {
  const pathname = usePathname()
  const [open, setOpen] = React.useState(false)
  const [companyOpen, setCompanyOpen] = React.useState(false)

  const isActive = (href: string) => href === '/' ? pathname === '/' : pathname.startsWith(href)

  return (
    <header className="border-b border-gray-200 bg-brand-light sticky top-0 z-40">
      <div className="container-default h-16 flex items-center gap-4">
        <Link href="/" className="shrink-0 text-base sm:text-lg font-semibold text-brand-dark max-w-[360px] truncate">
          FOOD AND BEVERAGE BRANDS LIMITED
        </Link>
        <nav className="hidden md:flex flex-1 items-center justify-center gap-5 lg:gap-8 flex-nowrap whitespace-nowrap overflow-visible px-2">
          {nav.map((item) => {
            if (item.children && item.children.length) {
              const isGroupActive = item.children.some((c) => isActive(c.href))
              return (
                <div
                  key={item.label}
                  className="relative"
                >
                  <button
                    onClick={() => setCompanyOpen((v) => !v)}
                    aria-expanded={companyOpen}
                    className={`nav-link whitespace-nowrap border-b-2 border-transparent hover:border-gray-300 ${
                      isGroupActive ? 'text-brand-blue border-brand-blue' : ''
                    }`}
                  >
                    {item.label}
                  </button>
                  {companyOpen && (
                    <div className="absolute left-0 mt-2 w-56 rounded-md border border-gray-200 bg-white shadow-lg z-50 max-h-[75vh] overflow-y-auto">
                      <ul className="py-2">
                        {item.children.map((child) => (
                          <li key={child.href}>
                            <Link
                              href={child.href}
                              className={`block px-4 py-2 text-sm ${
                                isActive(child.href) ? 'text-brand-blue font-medium' : 'text-gray-700'
                              } hover:bg-gray-50`}
                              onClick={() => setCompanyOpen(false)}
                            >
                              {child.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )
            }
            return (
              <Link
                key={item.href}
                href={item.href!}
                className={`nav-link whitespace-nowrap border-b-2 border-transparent hover:border-gray-300 ${
                  isActive(item.href!) ? 'text-brand-blue border-brand-blue font-semibold' : ''
                }`}
              >
                {item.label}
              </Link>
            )
          })}
        </nav>
        <button
          aria-label="Open menu"
          className="md:hidden inline-flex items-center justify-center rounded-md border border-gray-300 p-2 text-gray-700 hover:bg-gray-50"
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <line x1="3" y1="12" x2="21" y2="12"></line>
            <line x1="3" y1="18" x2="21" y2="18"></line>
          </svg>
        </button>
      </div>
      <div className="h-1 w-full bg-gradient-to-r from-brand-blue via-accent-yellow to-brand-blue" />
      {open && (
        <div className="md:hidden border-t border-gray-200 bg-brand-light">
          <div className="container-default py-3 flex flex-col gap-2">
            {nav.map((item) => {
              if (item.children && item.children.length) {
                const isGroupActive = item.children.some((c) => isActive(c.href))
                return (
                  <div key={item.label} className="">
                    <button
                      onClick={() => setCompanyOpen((v) => !v)}
                      className={`w-full text-left py-2 ${isGroupActive ? 'text-brand-blue font-medium' : 'text-gray-700'}`}
                    >
                      {item.label}
                    </button>
                    {companyOpen && (
                      <div className="ml-3 border-l border-gray-200 pl-3">
                        {item.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            className={`block py-2 text-sm ${
                              isActive(child.href) ? 'text-brand-blue font-medium' : 'text-gray-700'
                            }`}
                            onClick={() => setOpen(false)}
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                )
              }
              return (
                <Link
                  key={item.href}
                  href={item.href!}
                  className={`py-2 ${isActive(item.href!) ? 'text-brand-blue font-medium' : 'text-gray-700'}`}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              )
            })}
          </div>
        </div>
      )}
    </header>
  )
}
