import { Link } from 'react-router-dom'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-ink-100 bg-ink-900 text-ink-200">
      <div className="container-page grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <img src="/images/logo-full.png" alt="Ecogo Power Technology" className="h-8 w-auto brightness-0 invert" />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-400">
            Smart, eco-friendly and reliable solar energy solutions for homes, businesses and
            institutions across Kenya and East Africa.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-white">Company</h3>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link to="/about" className="hover:text-white">About us</Link></li>
            <li><Link to="/products" className="hover:text-white">Products</Link></li>
            <li><Link to="/services" className="hover:text-white">Services</Link></li>
            <li><Link to="/contact" className="hover:text-white">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-white">Get in touch</h3>
          <ul className="mt-4 space-y-2 text-sm text-ink-400">
            <li>Nairobi, Kenya</li>
            <li>
              <a href="tel:+254700000000" className="hover:text-white">+254 700 000 000</a>
            </li>
            <li>
              <a href="mailto:info@ecogopower.com" className="hover:text-white">info@ecogopower.com</a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-white">Solutions</h3>
          <ul className="mt-4 space-y-2 text-sm text-ink-400">
            <li>Solar security cameras</li>
            <li>Solar lighting</li>
            <li>Installation &amp; support</li>
          </ul>
        </div>
      </div>

      <div className="container-page flex flex-col gap-2 border-t border-ink-800 py-6 text-xs text-ink-500 sm:flex-row sm:items-center sm:justify-between">
        <p>&copy; {year} Ecogo Power Technology. All rights reserved.</p>
        <p>Built for a more sustainable East Africa.</p>
      </div>
    </footer>
  )
}
