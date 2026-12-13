import type { Metadata } from "next";
import "./components/xp/xp.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Menina Fashion — Moda feminina de marca própria",
  description: "Seu estilo. Sua essência. Seu momento. Conheça a Menina Fashion: moda feminina de marca própria no varejo. Av. 85, nº 1881, Setor Marista, Goiânia — Goiás. Entregas para todo o Brasil.",
  openGraph: {
    title: "Menina Fashion — Vista a sua essência",
    description: "Moda feminina de marca própria. Do Setor Marista, em Goiânia, para todo o Brasil.",
    locale: "pt_BR",
    type: "website",
    images: [{ url: "/images/fashion/editorial.jpg", width: 1600, height: 2400, alt: "Editorial ilustrativo de moda feminina — Menina Fashion" }],
  },
  icons: { icon: "/icon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR"><body>{children}</body></html>;
}
