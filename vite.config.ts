import path from "path";
import { fileURLToPath } from "url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, loadEnv, type Plugin } from "vite";
import { viteSingleFile } from "vite-plugin-singlefile";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// WhatsApp and Facebook need the full image address, so add the live domain when it is known.
const linkPreview = (siteUrl: string): Plugin => ({
  name: "link-preview",
  transformIndexHtml: (html) =>
    siteUrl
      ? html
          .replace(/content="\.?\/og-image\.png"/, `content="${siteUrl}/og-image.png"`)
          .replace("</head>", `  <meta property="og:url" content="${siteUrl}/" />\n    <link rel="canonical" href="${siteUrl}/" />\n  </head>`)
      : html,
});

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
  plugins: [
    react(),
    tailwindcss(),
    viteSingleFile(),
    linkPreview((loadEnv(mode, __dirname, "VITE_").VITE_SITE_URL || "https://www.oyealuminium.com").replace(/\/+$/, "")),
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
}));
