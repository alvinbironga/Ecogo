import { Link } from 'react-router-dom'
import { Button } from '../ui/Button'

export function Cta() {
  return (
    <section className="section-y bg-white">
      <div className="container-page">
        <div className="flex flex-col items-center gap-6 rounded-3xl bg-ink-900 px-6 py-14 text-center sm:px-16">
          <h2 className="text-2xl font-semibold text-white sm:text-3xl">
            Ready to power up with Ecogo?
          </h2>
          <p className="max-w-xl text-ink-300">
            Tell us about your home, business or institution and we'll help you find the right
            solar solution — no pressure, just honest advice.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/contact">
              <Button>Get a free consultation</Button>
            </Link>
            <Link to="/products">
              <Button variant="outline" className="border-white/30 text-white hover:bg-white/10">
                Browse products
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
