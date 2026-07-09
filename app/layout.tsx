import type { Metadata } from "next";
import { Anton, Bebas_Neue, Inter } from "next/font/google";
import "./globals.css";
import { EVENT_INFO } from "@/lib/constants";

const bebas = Bebas_Neue({ subsets: ["latin"], weight: "400", variable: "--font-bebas" });
const anton = Anton({ subsets: ["latin"], weight: "400", variable: "--font-anton" });
const inter = Inter({ subsets: ["latin", "vietnamese"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: EVENT_INFO.name,
  description: `${EVENT_INFO.subtitle} tại ${EVENT_INFO.venue}`,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi">
      <body className={`${bebas.variable} ${anton.variable} ${inter.variable} font-body antialiased`}>{children}</body>
    </html>
  );
}
