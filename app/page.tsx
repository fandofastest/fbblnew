export default function HomePage() {
  return (
    <main>
      <section className="relative bg-brand-light border-b border-gray-200">
        <div className="container-default py-16 sm:py-20">
          <div className="grid gap-10 md:grid-cols-2 md:items-center">
            <div>
              <h1 className="heading-1">FOOD AND BEVERAGE BRANDS LIMITED</h1>
              <p className="mt-4 lead max-w-2xl">
                A UK private limited company providing brand representation and distribution support for food and beverage businesses.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <a href="/about" className="btn">About Us</a>
                <a href="/contact" className="btn-secondary">Contact</a>
              </div>
              <dl className="mt-8 grid grid-cols-2 gap-6 text-sm">
                <div className="rounded-md border border-gray-200 bg-white p-4">
                  <dt className="text-gray-600">Jurisdiction</dt>
                  <dd className="mt-1 font-medium text-brand-dark">England and Wales</dd>
                </div>
                <div className="rounded-md border border-gray-200 bg-white p-4">
                  <dt className="text-gray-600">SIC</dt>
                  <dd className="mt-1 font-medium text-brand-dark">46170</dd>
                </div>
              </dl>
            </div>
            <div className="md:pl-8">
              <div className="card">
                <h2 className="heading-2">Company Overview</h2>
                <ul className="mt-4 space-y-2 text-gray-700">
                  <li><strong>Company Number:</strong> 11386094</li>
                  <li><strong>Incorporated:</strong> 29 May 2018</li>
                  <li><strong>Registered Office:</strong> Windsor House, Cornwall Road, Harrogate, United Kingdom, HG1 2PW</li>
                  <li><strong>Legal Status:</strong> Private Limited Company by Shares</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute inset-x-0 bottom-0 h-1">
          <div className="h-full w-full bg-gradient-to-r from-brand-blue via-accent-yellow to-brand-blue"></div>
        </div>
      </section>

      <section className="container-default py-16">
        <div className="grid gap-6 sm:grid-cols-2">
          <div className="card">
            <h2 className="heading-2">Our Role</h2>
            <p className="mt-3 text-gray-700">
              We act as agents involved in the sale of food, beverages and tobacco, assisting brand owners and partners with representation and route-to-market across the United Kingdom.
            </p>
          </div>
          <div className="card">
            <h2 className="heading-2">Professional Standards</h2>
            <p className="mt-3 text-gray-700">
              The company maintains a professional, compliance-led approach appropriate for due diligence, partner onboarding and payment provider verification.
            </p>
          </div>
        </div>
      </section>
    </main>
  )
}
