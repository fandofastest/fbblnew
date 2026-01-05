import Breadcrumbs from '@/components/Breadcrumbs'
import DefinitionList from '@/components/DefinitionList'

export const metadata = {
  title: 'About Us'
}

export default function AboutPage() {
  return (
    <main className="container-default py-12">
      <div className="mb-4"><Breadcrumbs items={[{ href: '/', label: 'Home' }, { href: '/about', label: 'About Us' }]} /></div>
      <h1 className="heading-1">About Us</h1>
      <div className="mt-6 grid gap-8 md:grid-cols-2">
        <div>
          <p className="text-gray-700">
            FOOD AND BEVERAGE BRANDS LIMITED is a private limited company by shares, incorporated in England and Wales on 29 May 2018. The company focuses on brand representation within the food and beverage sector and supports distribution arrangements across relevant channels.
          </p>
          <p className="mt-4 text-gray-700">
            Our role is agent-led: we support producers and brand owners with introductions, category alignment and trading readiness, helping to establish and maintain compliant commercial relationships.
          </p>
        </div>
        <div className="card">
          <h2 className="heading-2">Incorporation</h2>
          <div className="mt-3">
            <DefinitionList
              items={[
                { term: 'Company Number', detail: '11386094' },
                { term: 'Date of Incorporation', detail: '29 May 2018' },
                { term: 'Jurisdiction', detail: 'England and Wales' },
                { term: 'Legal Status', detail: 'Private Limited Company by Shares' },
              ]}
            />
          </div>
        </div>
      </div>
    </main>
  )
}
