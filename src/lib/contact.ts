// Single source of truth for the brand's public contact channels.
export const INSTAGRAM_HANDLE = "tulkul.in";
export const INSTAGRAM_URL = `https://instagram.com/${INSTAGRAM_HANDLE}`;
// ig.me opens a direct message thread rather than the profile page.
export const INSTAGRAM_DM_URL = `https://ig.me/m/${INSTAGRAM_HANDLE}`;

// Digits only, with country code — the format wa.me expects.
export const WHATSAPP_NUMBER = "919871376788";
export const WHATSAPP_DISPLAY = "+91 98713 76788";
export const CONTACT_EMAIL = "nighatmuna77@gmail.com";
export const CONTACT_NAME = "Nighat Munawar";

export function whatsappUrl(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

// The live site. Used for canonical URLs, link previews and the sitemap.
export const SITE_URL = "https://tulkul.in";
