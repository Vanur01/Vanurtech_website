/** India country code + WhatsApp number (no + or spaces) for wa.me links */
export const WHATSAPP_WA_ME_NUMBER = "917978874959";

export const WHATSAPP_DEFAULT_MESSAGE =
  "Hi Vanurmedia! I'm interested in your services. Could you share more details?";

export function getWhatsAppUrl(message = WHATSAPP_DEFAULT_MESSAGE): string {
  return `https://wa.me/${WHATSAPP_WA_ME_NUMBER}?text=${encodeURIComponent(message)}`;
}