// Business contact details: change them here and the whole site updates.
export const WHATSAPP_NUMBER = "2348065882336"; // Country code first, digits only.
export const PHONE_NUMBER = "+2348065882336";
export const PHONE_DISPLAY = "0806 588 2336";
export const ADDRESS = "5 Ifesowapo, Akute, Alagbado";
// Swap for the "Share" link from your Google Business Profile to open your exact listing.
export const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`oyealuminium, ${ADDRESS}`)}`;
export const INSTAGRAM_URL = "https://www.instagram.com/ademolaadeo?lqvp=c2ZpdHBjYjB6dndo";
export const TIKTOK_URL = "https://www.tiktok.com/@oyealuminium";

// Local development uses the local API. Live builds use VITE_API_BASE_URL, or the site's own domain if unset.
export const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || (import.meta.env.DEV ? "http://127.0.0.1:8000" : "")
).replace(/\/+$/, "");

export const whatsappUrl = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
