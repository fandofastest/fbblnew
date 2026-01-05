import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="mt-12 border-t border-gray-200 bg-white">
      <div className="container-default py-10">
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <p className="text-base font-semibold text-brand-dark">FOOD AND BEVERAGE BRANDS LIMITED</p>
            <p className="mt-2 text-sm text-gray-600">Company Number: 11386094 · England and Wales</p>
            <p className="mt-1 text-sm text-gray-600">Registered Office: Windsor House, Cornwall Road, Harrogate, United Kingdom, HG1 2PW</p>
            <p className="mt-1 text-sm text-gray-600">SIC: 46170 – Agents involved in the sale of food, beverages and tobacco</p>
          </div>
          <div className="grid grid-cols-2 gap-6">
            <div>
              <p className="text-sm font-semibold text-brand-dark">Company</p>
              <ul className="mt-3 space-y-2 text-sm text-gray-700">
                <li><Link href="/about">About Us</Link></li>
                <li><Link href="/business">Business Activities</Link></li>
                <li><Link href="/company">Company Information</Link></li>
                <li><Link href="/contact">Contact</Link></li>
              </ul>
            </div>
            <div>
              <p className="text-sm font-semibold text-brand-dark">Legal</p>
              <ul className="mt-3 space-y-2 text-sm text-gray-700">
                <li><Link href="/terms">Terms</Link></li>
                <li><Link href="/privacy">Privacy</Link></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t border-gray-200 pt-6 text-sm text-gray-600">
          © {new Date().getFullYear()} FOOD AND BEVERAGE BRANDS LIMITED. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
