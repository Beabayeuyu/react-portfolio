const BASE = import.meta.env.BASE_URL

export const EMAIL = 'bayuputra649@gmail.com'
export const PHONE = '+62 851-6961-3703'
export const PHONE_ALT = '+62 896-1464-4904'

/** Same number as PHONE_ALT, reduced to a valid `tel:` value. */
export const PHONE_TEL = PHONE_ALT.replace(/[^\d+]/g, '')

export const WHATSAPP_URL = 'https://wa.me/6285169613703'

/**
 * Single source of truth for the GitHub identity.
 * The profile URL is built from this handle so the label can never drift
 * away from the link again.
 */
export const GITHUB_HANDLE = 'Beabayeuyu'
export const GITHUB_URL = `https://github.com/${GITHUB_HANDLE}?tab=repositories`

export const CV_URL = `${BASE}cv/M-Bayu-Adi-Putra-CV.pdf`
export const PHOTO_URL = `${BASE}img/photo.jpg`
