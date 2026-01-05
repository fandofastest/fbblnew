import Breadcrumbs from '@/components/Breadcrumbs'

export const metadata = {
  title: 'How We Work'
}

export default function HowWeWorkPage() {
  return (
    <main className="container-default py-12">
      <div className="mb-4"><Breadcrumbs items={[{ href: '/', label: 'Home' }, { href: '/how-we-work', label: 'How We Work' }]} /></div>
      <section className="relative">
        <div className="aspect-[16/7] w-full overflow-hidden rounded-md border border-gray-200 bg-gray-50">
          <img src="/image.png" alt="How We Work" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-black/10 to-transparent" />
        </div>
        <div className="absolute inset-x-0 -bottom-1 h-1">
          <div className="h-full w-full bg-gradient-to-r from-brand-blue via-accent-yellow to-brand-blue"></div>
        </div>
      </section>
      <h1 className="heading-1">How we work with you</h1>
      <p className="mt-4 lead max-w-3xl">We work with you to achieve your goals.</p>

      <div className="mt-8 grid gap-6">
        <div className="card">
          <h2 className="heading-2">Flexible Engagement</h2>
          <div className="mt-3 space-y-4 text-gray-700">
            <p>We work the way you want to work with us.</p>
            <p>For some clients we serve as an integrated sales and marketing resource. For others, we act as specialist strategic advisors and implementers for new sectors or growth initiatives. We can also provide strategy, marketing and sales coaching to guide you through your challenges.</p>
            <p>Engagements may cover specific projects or end‑to‑end support, including securing sales and distribution opportunities, strategic planning, brand management and category marketing.</p>
          </div>
        </div>

        <div className="card">
          <h2 className="heading-2">Integrated Marketing, Sales and E‑commerce</h2>
          <div className="mt-3 space-y-4 text-gray-700">
            <p>We can be your marketing, sales and/or e‑commerce function, allowing you to cost‑effectively access experienced practitioners. Whatever stage your business is at, we help you devise appropriate strategies to move to the next level.</p>
          </div>
        </div>

        <div className="card">
          <h2 className="heading-2">Business Strategy, Marketing and Sales Coaching</h2>
          <div className="mt-3 space-y-4 text-gray-700">
            <p>We provide guidance grounded in extensive experience across strategy, brand development and customer value building.</p>
            <p>If eligible under local programmes (e.g. Leeds City Region Enterprise Partnership), we can support you through those routes.</p>
          </div>
        </div>

        <div className="card">
          <h2 className="heading-2">Projects</h2>
          <div className="mt-3 space-y-4 text-gray-700">
            <p>We frequently take on specific projects: business planning, product validation, sales opportunity mapping, channel strategies, improvements to sales and marketing practices, or implementation guidance for challenges not covered in‑house.</p>
            <p>We provide experienced support at cost‑effective rates.</p>
          </div>
        </div>
      </div>
    </main>
  )
}
