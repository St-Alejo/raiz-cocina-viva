const RAW = process.env.NEXT_PUBLIC_WHATSAPP ?? "+57 300 000 0000";

export const WHATSAPP_DISPLAY = RAW;
export const WHATSAPP_NUMBER = RAW.replace(/\D/g, "");

/** Enlace wa.me con el mensaje prellenado (el número es ficticio: sitio demo). */
export function whatsappLink(text?: string): string {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}
