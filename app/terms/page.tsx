import Breadcrumbs from '@/components/Breadcrumbs'

export const metadata = {
  title: 'Terms'
}

export default function TermsPage() {
  return (
    <main className="container-default py-12">
      <div className="mb-4"><Breadcrumbs items={[{ href: '/', label: 'Home' }, { href: '/terms', label: 'Terms' }]} /></div>
      <h1 className="heading-1">Terms</h1>
      <div className="mt-6 card">
        <p className="text-gray-700">
          The company’s terms are available to counterparties and partners upon request. This website provides a simplified overview only and does not constitute an offer to trade. For formal documentation, please contact the company using the details on the Contact page.
        </p>
        <p className="mt-4 text-gray-700">
          Any engagement is subject to due diligence, contractual agreement, and applicable law within the jurisdiction of England and Wales.
        </p>
      </div>
    </main>
  )
}
