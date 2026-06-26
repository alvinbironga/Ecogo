import { buildWhatsAppLink } from '../../utils/format'

export function WhatsAppButton() {
  return (
    <a
      href={buildWhatsAppLink("Hi Ecogo, I'd like to ask about your solar products.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Ecogo on WhatsApp"
      className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-105 sm:bottom-6 sm:right-6"
    >
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-7 w-7" aria-hidden="true">
        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.87.51 3.62 1.4 5.12L2 22l5.18-1.49a9.86 9.86 0 0 0 4.86 1.27h.01c5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2Zm5.8 14.1c-.24.68-1.4 1.3-1.93 1.38-.5.08-1.12.11-1.81-.11-.42-.13-.95-.3-1.64-.59-2.88-1.24-4.76-4.13-4.9-4.32-.14-.19-1.17-1.55-1.17-2.96 0-1.4.74-2.09 1-2.38.26-.28.57-.35.76-.35h.55c.18 0 .43-.07.67.51.24.58.81 2 .89 2.14.07.14.12.3.02.49-.1.19-.16.3-.31.46-.15.16-.31.36-.45.49-.15.14-.3.29-.13.57.17.28.76 1.25 1.63 2.02 1.12 1 2.06 1.32 2.36 1.46.3.14.47.12.65-.07.18-.2.78-.9.99-1.21.21-.31.41-.26.69-.16.28.1 1.79.84 2.1.99.3.14.5.21.57.33.07.12.07.69-.17 1.37Z" />
      </svg>
    </a>
  )
}
