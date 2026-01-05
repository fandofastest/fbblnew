import Breadcrumbs from '@/components/Breadcrumbs'

export const metadata = {
  title: 'Privacy'
}

export default function PrivacyPage() {
  return (
    <main className="container-default py-12">
      <div className="mb-4"><Breadcrumbs items={[{ href: '/', label: 'Home' }, { href: '/privacy', label: 'Privacy' }]} /></div>
      <h1 className="heading-1">Privacy</h1>
      <div className="mt-6 card">
        <p className="text-gray-700">
          The company’s privacy information is available to counterparties and partners upon request. This site does not collect personal data beyond standard web server logs. If you contact the company, any information provided will be used solely for the purpose of responding to your enquiry.
        </p>
        <p className="mt-4 text-gray-700">
          For formal privacy documentation and policies, please contact the company using the details on the Contact page. Any processing will comply with applicable UK data protection law.
        </p>
      </div>
    </main>
  )
}
