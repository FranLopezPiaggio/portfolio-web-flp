import type { Metadata } from "next";
import { DM_Sans, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { MotionProvider } from "@/shared/motion/MotionProvider";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-sans-loaded",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono-loaded",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-display-loaded",
  display: "swap",
});

const description =
  "Agencia de desarrollo de software a medida especializada en soluciones escalables, plataformas web de alta concurrencia y arquitectura cloud.";

export const metadata: Metadata = {
  title: "flp-dev — Desarrollo de Software a Medida y Soluciones Escalables",
  description,
  openGraph: {
    title: "flp-dev — Desarrollo de Software a Medida y Soluciones Escalables",
    description,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="es"
      className={`dark scroll-smooth ${dmSans.variable} ${jetbrainsMono.variable} ${plusJakarta.variable}`}
    >
      <body className="bg-[#060607] text-[#F4F4F6] antialiased selection:bg-[#3B82F6]/30 selection:text-white">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
