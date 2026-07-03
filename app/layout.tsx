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

export const metadata: Metadata = {
  title: "deploy — פיתוח מוצר בסטנדרט בינלאומי",
  description:
    "עיצוב ופיתוח ליזמים שרוצים לצאת לשוק חזק ומהר. בסטנדרט עיצובי של מותגי ענק, בשילוב פיתוח חכם ויעיל שמבוסס על AI ו-Low-Code.",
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
