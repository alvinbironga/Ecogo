import { EnquiryForm } from '../components/products/EnquiryForm'
import { buildWhatsAppLink } from '../utils/format'

export function Contact() {
  return (
    <>
      <section className="bg-ink-900 py-20 text-white sm:py-28">
        <div className="container-page max-w-3xl">
          <h1 className="text-3xl font-semibold sm:text-4xl">Contact us</h1>
          <p className="mt-4 text-ink-300">
            Have a question about a product, installation, or bulk order? We'd love to hear from you.
          </p>
        </div>
      </section>

      <section className="section-y bg-white">
        <div className="container-page grid gap-16 lg:grid-cols-2">
          <div>
            <h2 className="text-lg font-semibold text-ink-900">Send us a message</h2>
            <div className="mt-6">
              <EnquiryForm />
            </div>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-ink-900">Other ways to reach us</h2>
            <dl className="mt-6 space-y-5 text-sm">
              <div>
                <dt className="text-ink-400">Phone</dt>
                <dd className="mt-1 font-medium text-ink-900">
                  <a href="tel:+254700000000">+254 700 000 000</a>
                </dd>
              </div>
              <div>
                <dt className="text-ink-400">Email</dt>
                <dd className="mt-1 font-medium text-ink-900">
                  <a href="mailto:info@ecogopower.com">info@ecogopower.com</a>
                </dd>
              </div>
              <div>
                <dt className="text-ink-400">WhatsApp</dt>
                <dd className="mt-1 font-medium text-ink-900">
                  <a href={buildWhatsAppLink('Hi Ecogo, I have a question.')} target="_blank" rel="noopener noreferrer">
                    Chat with us
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-ink-400">Location</dt>
                <dd className="mt-1 font-medium text-ink-900">Nairobi, Kenya</dd>
              </div>
            </dl>

            <div className="mt-8 overflow-hidden rounded-2xl border border-ink-100">
              <iframe
                title="Ecogo Power Technology location"
                src="https://www.google.com/maps?q=Nairobi,Kenya&output=embed"
                width="100%"
                height="280"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <p className="mt-2 text-xs text-ink-400">
              Map centred on Nairobi — update with your exact office location in the code once
              confirmed.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
