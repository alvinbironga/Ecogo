import { Link } from 'react-router-dom'
import { Button } from '../ui/Button'

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-ink-900">
      <div className="absolute inset-0 bg-gradient-to-br from-brand-green-900/40 via-ink-900 to-brand-blue-900/40" />
      <div className="container-page relative flex flex-col gap-8 py-24 sm:py-32 lg:flex-row lg:items-center lg:py-40">
        <div className="max-w-2xl">
          <span className="inline-flex items-center rounded-full bg-white/10 px-4 py-1.5 text-xs font-medium text-brand-green-300">
            Solar energy solutions, made for Kenya
          </span>
          <h1 className="mt-6 text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
            Smart, reliable power for every home and business
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-300">
            Ecogo Power Technology designs and supplies solar-powered security cameras, lighting and
            energy products — built for dependable performance across Kenya and East Africa.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link to="/products">
              <Button>Explore products</Button>
            </Link>
            <Link to="/contact">
              <Button variant="outline" className="border-white/30 text-white hover:bg-white/10">
                Talk to our team
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
