import Breadcrumbs from '@/components/Breadcrumbs'
import DefinitionList from '@/components/DefinitionList'

export const metadata = {
  title: 'Company Information'
}

export default function CompanyInfoPage() {
  return (
    <main className="container-default py-12">
      <div className="mb-4"><Breadcrumbs items={[{ href: '/', label: 'Home' }, { href: '/company', label: 'Company Information' }]} /></div>
      <h1 className="heading-1">Company Information</h1>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <div className="card">
          <h2 className="heading-2">Registered Details</h2>
          <div className="mt-3">
            <DefinitionList
              items={[
                { term: 'Company Name', detail: 'FOOD AND BEVERAGE BRANDS LIMITED' },
                { term: 'Company Number', detail: '11386094' },
                { term: 'Jurisdiction', detail: 'England and Wales' },
                { term: 'Registered Office', detail: 'Windsor House, Cornwall Road, Harrogate, United Kingdom, HG1 2PW' },
                { term: 'SIC Code', detail: '46170 – Agents involved in the sale of food, beverages and tobacco' },
              ]}
            />
          </div>
        </div>
        <div className="card">
          <h2 className="heading-2">Directors</h2>
          <ul className="mt-3 space-y-2 text-gray-700">
            <li>Paul John Martin (Director, British)</li>
            <li>Michael Thomas Driver (Director, British)</li>
          </ul>
        </div>
      </div>

      <div className="mt-8 card">
        <h2 className="heading-2">Share Capital</h2>
        <p className="mt-3 text-gray-700">
          Summary information may be provided to counterparties upon request. This site provides a simplified overview only.
        </p>
      </div>
    </main>
  )
}
