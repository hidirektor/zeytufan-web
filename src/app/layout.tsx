import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { EduMyBackendProvider } from "@/context/edumy-backend.context";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title:
    "Zeytufan EduMy | Yapay Zekâ Destekli Hibrit Eğitim Koçluk & Sınav Analiz Platformu",
  description:
    "Türkiye'nin hibrit modelli yapay zekâ destekli eğitim koçluk, deneme analizi, haftalık planlama, ön muhasebe, Zoom entegrasyonu ve SMS bilgilendirme yazılımı.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="tr"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col">
        <EduMyBackendProvider>{children}</EduMyBackendProvider>
      </body>
    </html>
  );
}
