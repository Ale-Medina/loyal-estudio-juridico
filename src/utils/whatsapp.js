// Normaliza un teléfono argentino (con o sin código de país) a un link wa.me.
// Acepta tanto "+5493855077262" como "3855307368" (formato local sin 54 9).
export function toWhatsappLink(phone, message = '') {
  const digits = phone.replace(/\D/g, '')
  const normalized = digits.startsWith('54') ? digits : `549${digits.replace(/^0/, '')}`
  const query = message ? `?text=${encodeURIComponent(message)}` : ''
  return `https://wa.me/${normalized}${query}`
}
