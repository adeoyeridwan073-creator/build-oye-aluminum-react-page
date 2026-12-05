// Business contact details: change them here and the whole site updates.
export const WHATSAPP_NUMBER = "2349016486105"; // Country code first, digits only.
export const PHONE_NUMBER = "+2349016486105";
export const PHONE_DISPLAY = "0901 648 6105";
export const INSTAGRAM_URL = "https://www.instagram.com/ademolaadeo?lqvp=c2ZpdHBjYjB6dndo";

// Local development uses the local API. Live builds use VITE_API_BASE_URL, or the site's own domain if unset.
export const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || (import.meta.env.DEV ? "http://127.0.0.1:8000" : "")
).replace(/\/+$/, "");

export const whatsappUrl = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
