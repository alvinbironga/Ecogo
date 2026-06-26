import { Hero } from '../components/home/Hero'
import { FeaturedProducts } from '../components/home/FeaturedProducts'
import { WhyChooseUs } from '../components/home/WhyChooseUs'
import { Sustainability } from '../components/home/Sustainability'
import { Cta } from '../components/home/Cta'

export function Home() {
  return (
    <>
      <Hero />

      <section className="section-y bg-white">
        <div className="container-page max-w-3xl text-center">
          <h2 className="text-2xl font-semibold text-ink-900 sm:text-3xl">
            Who we are
          </h2>
          <p className="mt-4 leading-relaxed text-ink-500">
            Ecogo Power Technology is a Nairobi-based energy technology company focused on
            delivering smart, eco-friendly and reliable solar solutions — from outdoor security
            cameras to lighting — for homes, businesses and institutions across Kenya, with East
            Africa next on our roadmap.
          </p>
        </div>
      </section>

      <FeaturedProducts />
      <WhyChooseUs />
      <Sustainability />
      <Cta />
    </>
  )
}
