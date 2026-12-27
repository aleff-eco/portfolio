import { Inter, Oswald, Sora } from "next/font/google";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { ClientProviders } from "@/components/ClientProviders";
import { SITE_URL } from "@/content/site";
import "./globals.css";

const sora = Sora({ subsets: ["latin"], variable: "--font-sora", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const oswald = Oswald({ subsets: ["latin"], weight: ["500", "600"], variable: "--font-oswald", display: "swap", preload: false });

export const siteViewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#eef1f5" },
    { media: "(prefers-color-scheme: dark)", color: "#0f1621" },
  ],
};

export const siteMetadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: "Aleff Espinosa",
  authors: [{ name: "Aleff Espinosa Córdova", url: SITE_URL }],
  creator: "Aleff Espinosa Córdova",
  publisher: "Aleff Espinosa Córdova",
  category: "technology",
  formatDetection: { telephone: false },
};

export function Document({ lang, children }) {
  return (
    <html lang={lang} className={`${sora.variable} ${inter.variable} ${oswald.variable}`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: 'try{var t=localStorage.getItem("theme");if(t==="dark"||(!t&&matchMedia("(prefers-color-scheme: dark)").matches))document.documentElement.classList.add("dark")}catch(e){}',
          }}
        />
      </head>
      <body>
        {children}
        <ClientProviders />
        <SpeedInsights />
      </body>
    </html>
  );
}
