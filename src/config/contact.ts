export const CONTACT_CONFIG = {
  brandName: 'Tirtha India',
  whatsappDisplay: '+91 6395462680',
  whatsappDigits: '916395462680',
  phoneDisplay: '+91 6395462680',
  phoneE164: '+916395462680',
  email: 'ksharma59750@gmail.com',
  instagramUrl: 'https://www.instagram.com/yogkrisna/',
  instagramHandle: '@yogkrisna',
  defaultWhatsappMessage:
    "Hello! I discovered your website and I'm interested in exploring your travel experiences in India. I'd love to know more about your destinations, yoga retreats and spiritual journeys.",
  defaultEmailSubject: 'Enquiry — Tirtha India Journeys',
} as const

export function getWhatsAppUrl(message: string = CONTACT_CONFIG.defaultWhatsappMessage): string {
  return `https://wa.me/${CONTACT_CONFIG.whatsappDigits}?text=${encodeURIComponent(message)}`
}

export function getTelUrl(): string {
  return `tel:${CONTACT_CONFIG.phoneE164}`
}

export function getMailtoUrl(subject: string = CONTACT_CONFIG.defaultEmailSubject): string {
  return `mailto:${CONTACT_CONFIG.email}?subject=${encodeURIComponent(subject)}`
}
