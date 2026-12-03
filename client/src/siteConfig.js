const configuredSiteUrl = import.meta.env.VITE_SITE_URL || 'https://crestbridgetechnologies.netlify.app'

export const SITE_URL = configuredSiteUrl.replace(/\/+$/, '')

// Single source of truth for the published phone number.
// Both the tel: link and the WhatsApp link derive from this value.
export const PHONE_NUMBER = '+2348102949173'
export const PHONE_DISPLAY = '+234 810 294 9173'
export const WHATSAPP_NUMBER = PHONE_NUMBER.replace(/\D/g, '')

export const EMAIL = 'crestbridgetechnologies@gmail.com'
export const MAILTO_URL = `mailto:${EMAIL}?subject=Project%20enquiry`
export const TEL_URL = `tel:${PHONE_NUMBER}`

export const WHATSAPP_MESSAGE =
  'Hello Crestbridge Technologies, I would like to discuss a project.'
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`

export const PORTFOLIO_URL = 'https://gerald-mathew.me'
export const GITHUB_URL = 'https://github.com/crestbridgetechnologies'
