import type { Metadata } from "next";
import { DM_Sans, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { I18nProvider } from "@/shared/i18n";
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
  "Tecnología, producto digital y marketing en un solo lugar. Ayudo a empresas, PyMEs e instituciones a vender más, ordenar su operación y ganar presencia real, en Argentina y el exterior.";

export const metadata: Metadata = {
  title: "flp-dev | Tecnología, producto digital y marketing para tu negocio",
  description,
  openGraph: {
    title: "flp-dev | Desarrollo de Software a Medida y Soluciones Escalables",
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
      <body className="bg-canvas text-ink antialiased selection:bg-accent/30 selection:text-ink">
        <I18nProvider>
          <MotionProvider>{children}</MotionProvider>
        </I18nProvider>
      </body>
    </html>
  );
}
