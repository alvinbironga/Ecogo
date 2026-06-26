export function Sustainability() {
  return (
    <section className="section-y bg-brand-green-900 text-white">
      <div className="container-page grid gap-10 lg:grid-cols-2 lg:items-center">
        <div>
          <span className="inline-flex items-center rounded-full bg-white/10 px-4 py-1.5 text-xs font-medium text-brand-green-200">
            Our commitment
          </span>
          <h2 className="mt-6 text-2xl font-semibold sm:text-3xl">
            Power that doesn't cost the earth
          </h2>
          <p className="mt-4 max-w-xl leading-relaxed text-brand-green-100">
            Every Ecogo product is solar-first by design — reducing dependence on the grid and
            diesel backup, cutting long-term running costs, and giving homes, businesses and
            institutions a cleaner way to stay powered and secure.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {[
            'Solar-powered by default',
            'Built to outlast the grid',
            'Lower running costs over time',
            'Designed for East African conditions',
          ].map((point) => (
            <div key={point} className="rounded-xl bg-white/5 p-5 text-sm font-medium text-white">
              {point}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
