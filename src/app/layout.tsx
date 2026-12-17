import type { Metadata } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import { LanguageProvider } from "@/context/LanguageContext";
import InteractiveBackground from "@/components/InteractiveBackground";
import ScrollReset from "@/components/ScrollReset";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Jose Olan — Full Stack Developer · Data & Cloud",
  description:
    "Construyendo soluciones con código, datos, diseño y propósito. Portafolio de Jose Olan, desarrollador Full Stack.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="es"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrains.variable} antialiased`}
    >
      <body>
        <LanguageProvider>
          <ScrollReset />
          <InteractiveBackground />
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
