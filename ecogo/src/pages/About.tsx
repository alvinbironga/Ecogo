const VALUES = [
  { title: 'Innovation', description: 'We track and adopt better solar technology so our customers don\u2019t have to.' },
  { title: 'Reliability', description: 'Products are chosen and tested for dependable, all-day performance.' },
  { title: 'Sustainability', description: 'Solar-first design, in everything we sell.' },
  { title: 'Professionalism', description: 'Clear pricing, honest advice, and dependable after-sales support.' },
  { title: 'Trust', description: 'We stand behind every product with warranty and local support.' },
  { title: 'Technical expertise', description: 'We help you choose the right specification — not just the cheapest one.' },
]

export function About() {
  return (
    <>
      <section className="bg-ink-900 py-20 text-white sm:py-28">
        <div className="container-page max-w-3xl">
          <h1 className="text-3xl font-semibold sm:text-4xl">About Ecogo Power Technology</h1>
          <p className="mt-4 text-ink-300">
            Building a more reliable, sustainable energy future for Kenya and East Africa.
          </p>
        </div>
      </section>

      <section className="section-y bg-white">
        <div className="container-page grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-xl font-semibold text-ink-900">Our story</h2>
            <p className="mt-4 leading-relaxed text-ink-500">
              Ecogo Power Technology was founded in Nairobi to close a simple gap: too many
              homes, businesses and institutions in Kenya still rely on unreliable grid power and
              unreliable security equipment. We bring together solar energy and smart security
              technology — solar-powered cameras, lighting and energy products — designed to keep
              working when the grid doesn't.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-semibold text-ink-900">Why Ecogo exists</h2>
            <p className="mt-4 leading-relaxed text-ink-500">
              Energy reliability shouldn't be a luxury. As Kenya's homes, businesses and
              institutions grow, the demand for power that works everywhere — on or off the grid —
              keeps growing with it. Ecogo exists to make that power smart, affordable and
              genuinely sustainable.
            </p>
          </div>
        </div>
      </section>

      <section className="section-y bg-ink-50">
        <div className="container-page grid gap-8 sm:grid-cols-2">
          <div className="rounded-2xl bg-white p-8">
            <h3 className="font-semibold text-ink-900">Our mission</h3>
            <p className="mt-3 text-sm leading-relaxed text-ink-500">
              To deliver smart, eco-friendly and reliable energy solutions that empower homes,
              businesses and institutions across Kenya and East Africa.
            </p>
          </div>
          <div className="rounded-2xl bg-white p-8">
            <h3 className="font-semibold text-ink-900">Our vision</h3>
            <p className="mt-3 text-sm leading-relaxed text-ink-500">
              A future where dependable, sustainable power is the default — not the exception —
              across every community we serve.
            </p>
          </div>
        </div>
      </section>

      <section className="section-y bg-white">
        <div className="container-page">
          <h2 className="text-2xl font-semibold text-ink-900 sm:text-3xl">Our core values</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {VALUES.map((value) => (
              <div key={value.title} className="rounded-2xl border border-ink-100 p-6">
                <h3 className="font-semibold text-ink-900">{value.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-500">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
