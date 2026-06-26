const SERVICES = [
  {
    title: 'Free consultation',
    description:
      'Tell us about your home, business or institution and we\u2019ll recommend the right cameras, lighting or energy setup for your needs and budget.',
  },
  {
    title: 'Professional installation',
    description:
      'Our technicians handle mounting, wiring and configuration so your solar cameras and lighting work correctly from day one.',
  },
  {
    title: 'Technical support',
    description:
      'Questions after installation? Our team is reachable by phone and WhatsApp for troubleshooting and guidance.',
  },
  {
    title: 'Maintenance & servicing',
    description:
      'Routine checks and servicing to keep panels, batteries and cameras performing at their best over the long run.',
  },
  {
    title: 'Warranty support',
    description:
      'Every product comes with manufacturer warranty support, handled directly through our Nairobi office.',
  },
  {
    title: 'Bulk & institutional supply',
    description:
      'Supplying multiple units for estates, schools, churches or businesses? We offer tailored pricing and rollout support.',
  },
]

export function Services() {
  return (
    <>
      <section className="bg-ink-900 py-20 text-white sm:py-28">
        <div className="container-page max-w-3xl">
          <h1 className="text-3xl font-semibold sm:text-4xl">Services</h1>
          <p className="mt-4 text-ink-300">
            From first consultation to long-term support — we're with you for the life of your
            installation.
          </p>
        </div>
      </section>

      <section className="section-y bg-white">
        <div className="container-page">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => (
              <div key={service.title} className="rounded-2xl border border-ink-100 p-6">
                <h3 className="font-semibold text-ink-900">{service.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-500">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
