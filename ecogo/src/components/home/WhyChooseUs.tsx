const REASONS = [
  {
    title: 'Built for reliability',
    description: 'Every product is selected and tested for dependable, all-day performance — even off-grid.',
  },
  {
    title: 'Genuinely sustainable',
    description: 'Solar-first design reduces reliance on the grid and lowers your long-term running costs.',
  },
  {
    title: 'Local support',
    description: 'Based in Nairobi, with installation, consultation and after-sales support across Kenya.',
  },
  {
    title: 'Technical expertise',
    description: 'We help you choose the right specification for your home, business or institution.',
  },
]

export function WhyChooseUs() {
  return (
    <section className="section-y bg-ink-50">
      <div className="container-page">
        <h2 className="text-2xl font-semibold text-ink-900 sm:text-3xl">Why choose Ecogo</h2>
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {REASONS.map((reason) => (
            <div key={reason.title} className="rounded-2xl bg-white p-6">
              <h3 className="font-semibold text-ink-900">{reason.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-500">{reason.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
