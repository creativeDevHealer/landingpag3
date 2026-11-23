import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import ScrollReveal from "@/components/ScrollReveal";

// Brand font (Discovery Fs) — the project uses only Light (300) and Medium
// (500), so only those two faces are loaded.
const discovery = localFont({
  src: [
    {
      path: "../public/assets/fonts/Discovery/Discovery_Fs-Light.ttf",
      weight: "300",
      style: "normal",
    },
    {
      path: "../public/assets/fonts/Discovery/Discovery_Fs-Medium.ttf",
      weight: "500",
      style: "normal",
    },
  ],
  variable: "--font-discovery",
  display: "swap",
  fallback: ["Assistant", "sans-serif"],
});

const title = "דיפלוי | פיתוח מערכות והטמעת סוכני AI לעסקים";
const description = "דיפלוי בונה מערכות מותאמות לעסק ומשלבת סוכני AI במכירות, בתפעול ובכספים. מגדירים מראש איך נמדוד את החיסכון. לא חסכנו לכם זמן או כסף? לא שילמתם.";

export const metadata: Metadata = {
  metadataBase: new URL("https://business.dply.co"),
  title, description,
  alternates: { canonical: "/" },
  icons: { icon: "/assets/brand/deploy-icon.svg" },
  openGraph: { type: "website", locale: "he_IL", url: "/", siteName: "Deploy", title, description,
    images: [{ url: "/assets/brand/business-share.jpg", width: 1200, height: 630, alt: "דיפלוי – פיתוח מערכות והטמעת סוכני AI לעסקים" }] },
  twitter: { card: "summary_large_image", title, description, images: ["/assets/brand/business-share.jpg"] },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="he" dir="rtl" className={discovery.variable}>
      <body className="font-sans antialiased overflow-x-hidden">
        {children}
        <ScrollReveal />
      </body>
    </html>
  );
}
