import type { Metadata } from "next";
import { Onest, Inter_Tight } from "next/font/google";
import "./globals.css";

const onest = Onest({
  variable: "--font-onest",
  subsets: ["latin"],
  weight: ["300", "400", "700"],
});

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
  weight: ["300", "400"],
});

export const metadata: Metadata = {
  title: "ONYX — Elite Performance Sanctuary",
  description: "Beyond fitness. The atmospheric precision and elite discipline required for true physical evolution.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${onest.variable} ${interTight.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-[family-name:var(--font-onest)] bg-black text-white text-lg md:text-xl overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
