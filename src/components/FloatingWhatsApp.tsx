import { CONTACT_CONFIG, getWhatsAppUrl } from '../config/contact'
import { WhatsAppIcon } from './WhatsAppIcon'

export function FloatingWhatsApp() {
  return (
    <div className="fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-40 group flex items-center gap-3">
      {/* Subtle editorial tooltip revealed softly on desktop hover */}
      <span
        aria-hidden="true"
        className="hidden sm:inline-flex items-center px-3.5 py-1.5 rounded-full bg-[#252820]/92 text-[#F5F1E9] font-sans-ed text-[11px] tracking-[0.14em] uppercase shadow-[0_8px_24px_rgba(33,34,29,0.2)] opacity-0 translate-x-2 pointer-events-none transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0"
      >
        WhatsApp Us
      </span>

      <a
        href={getWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat with ${CONTACT_CONFIG.brandName} on WhatsApp (${CONTACT_CONFIG.whatsappDisplay})`}
        className="flex items-center justify-center w-[50px] h-[50px] sm:w-[54px] sm:h-[54px] rounded-full bg-[#25D366] text-white shadow-[0_8px_24px_rgba(33,34,29,0.22)] transition-all duration-300 hover:bg-[#1EBE5B] hover:scale-105 hover:shadow-[0_12px_28px_rgba(37,211,102,0.38)] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#263D32]"
      >
        <WhatsAppIcon className="w-[26px] h-[26px] sm:w-[28px] sm:h-[28px]" />
      </a>
    </div>
  )
}
