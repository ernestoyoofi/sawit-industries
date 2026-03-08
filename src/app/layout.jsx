import { Geist, Geist_Mono, Inter, Tektur } from "next/font/google";
import LocalFont from "next/font/local";
import "./globals.css";
import Root from "@/components/meta/root";

// Fonts
const harmonyOSSans = LocalFont({
  src: [
    {
      path: "./fonts/harmonyos-sans/HarmonyOS_Sans_Thin.woff",
      weight: "100",
      style: "normal",
    },
    {
      path: "./fonts/harmonyos-sans/HarmonyOS_Sans_Thin_Italic.woff",
      weight: "100",
      style: "italic",
    },
    {
      path: "./fonts/harmonyos-sans/HarmonyOS_Sans_Light.woff",
      weight: "300",
      style: "normal",
    },
    {
      path: "./fonts/harmonyos-sans/HarmonyOS_Sans_Light_Italic.woff",
      weight: "300",
      style: "italic",
    },
    {
      path: "./fonts/harmonyos-sans/HarmonyOS_Sans_Regular.woff",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/harmonyos-sans/HarmonyOS_Sans_Regular_Italic.woff",
      weight: "400",
      style: "italic",
    },
    {
      path: "./fonts/harmonyos-sans/HarmonyOS_Sans_Medium.woff",
      weight: "500",
      style: "normal",
    },
    {
      path: "./fonts/harmonyos-sans/HarmonyOS_Sans_Medium_Italic.woff",
      weight: "500",
      style: "italic",
    },
    {
      path: "./fonts/harmonyos-sans/HarmonyOS_Sans_Bold.woff",
      weight: "700",
      style: "normal",
    },
    {
      path: "./fonts/harmonyos-sans/HarmonyOS_Sans_Bold_Italic.woff",
      weight: "700",
      style: "italic",
    },
    {
      path: "./fonts/harmonyos-sans/HarmonyOS_Sans_Black.woff",
      weight: "900",
      style: "normal",
    },
    {
      path: "./fonts/harmonyos-sans/HarmonyOS_Sans_Black_Italic.woff",
      weight: "900",
      style: "italic",
    },
  ],
  variable: "--font-harmonyos", // Custom CSS Variable
});
const fonts_tektur = Tektur({
  variable: "--font-tektur",
  subsets: ["latin"],
})
const fonts_inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Metadata
const globalUrl = "https://sawitindustries.vercel.app";
export const metadata = {
  siteName: "Sawit Industries: Endfield Estate",
  title: {
    default: "Sawit Industries: Endfield Estate",
    template: "%s - Sawit Industries",
  },
  referrer: "origin-when-cross-origin",
  description:
    "Sector-A1: Operational Excellence in Palm Oil Industrialization & Downstream Synthesis.",
  creator: "github.com/ernestoyoofi",
  metadataBase: new URL(globalUrl),
  url: globalUrl,
  category: [
    "Palm Oil Industrialization",
    "Downstream Synthesis",
    "Sawit Industries",
    "Sector-A1",
    "Operational Excellence",
    "Palm Oil",
  ],
  openGraph: {
    title: "Sawit Industries: Endfield Estate",
    images: [`${globalUrl}/open-gh.webp`],
    locale: "id_ID",
    type: "website",
  },
  twitter: {
    title: "Sawit Industries: Endfield Estate",
    description:
      "Sector-A1: Operational Excellence in Palm Oil Industrialization & Downstream Synthesis.",
    image: `${globalUrl}/open-gh.webp`,
  },
};

// JsonLD
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Sawit Industries: Endfield Estate",
  description:
    "Sector-A1: Operational Excellence in Palm Oil Industrialization & Downstream Synthesis.",
  url: globalUrl,
  publisher: {
    "@type": "Organization",
    name: "Sawit Industries",
    url: globalUrl,
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "Endfield Estate, Jl. R.P. Soeroso No.2-4 Jakarta Pusat, 10330, Indonesia",
      addressLocality: "Jakarta",
      addressCountry: "ID",
    },
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${fonts_inter.variable} ${fonts_tektur.variable} ${harmonyOSSans.variable} ${geistSans.variable} ${geistMono.variable} antialiased`}
        audio-effect-play="true"
      >
        <Root>{children}</Root>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script
          defer
          src="https://cloud.umami.is/script.js"
          data-website-id="e6188662-676c-49e9-98c2-a30c44def170"
        ></script>
      </body>
    </html>
  );
}
