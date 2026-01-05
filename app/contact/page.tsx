import ContactForm from '@/components/ContactForm'

export const metadata = {
  title: 'Contact'
}

export default function ContactPage() {
  // Server Component: renders static content and a client-side form component
  // for interactivity without passing handlers through server boundaries.
  return (
    <main className="container-default py-12">
      <h1 className="heading-1">Contact</h1>
      <div className="mt-6 grid gap-8 md:grid-cols-2">
        <div className="card">
          <h2 className="heading-2">Registered Office</h2>
          <p className="mt-3 text-gray-700">
            Windsor House, Cornwall Road, Harrogate, United Kingdom, HG1 2PW
          </p>
          <ContactForm />
        </div>
        <div className="card">
          <h2 className="heading-2">Map: Harrogate, UK</h2>
          <div className="mt-3 aspect-video w-full overflow-hidden rounded-md">
            <iframe
              title="Harrogate Map"
              src="https://www.google.com/maps?q=Harrogate%20HG1%202PW&output=embed"
              width="100%"
              height="100%"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full border-0"
            />
          </div>
        </div>
      </div>
    </main>
  )
}
