export const metadata = {
  title: 'Business Activities'
}

export default function BusinessPage() {
  return (
    <main className="container-default py-12">
      <h1 className="heading-1">Business Activities</h1>
      <p className="mt-4 lead max-w-3xl">
        Overview of food and beverage brand representation with an agent and distribution focus.
      </p>

      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        <div className="card">
          <h2 className="heading-2">Agent-focused Services</h2>
          <ul className="mt-3 list-disc pl-5 text-gray-700 space-y-2">
            <li>Brand representation to trade partners and distributors</li>
            <li>Market introductions and category positioning</li>
            <li>Commercial liaison between brand owners and counterparties</li>
            <li>Non-ecommerce support; no direct-to-consumer sales</li>
          </ul>
        </div>
        <div className="card">
          <h2 className="heading-2">Distribution Support</h2>
          <ul className="mt-3 list-disc pl-5 text-gray-700 space-y-2">
            <li>Support for route-to-market frameworks</li>
            <li>Coordination with logistics and wholesale partners</li>
            <li>Compliance-aware documentation and onboarding</li>
            <li>Ongoing account support as required</li>
          </ul>
        </div>
      </div>
    </main>
  )
}
