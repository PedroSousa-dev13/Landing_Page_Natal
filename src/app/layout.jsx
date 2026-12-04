import "./globals.css";
import { Anton, Inter } from "next/font/google";

const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-anton",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-inter",
  display: "swap",
});

const SITE_URL = "https://pedrosousa-dev13.github.io/Landing_Page_Natal";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: "NATAL NA VICE — O assalto final de 2026",
  description:
    "24 de Dezembro. A cidade vestiu-se de neon e o velhinho voltou ao jogo. Garante o teu lugar no maior evento de Natal do ano.",
  keywords: ["natal", "festa", "vice", "evento", "ano novo"],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pt_PT",
    url: "/",
    siteName: "Natal na Vice",
    title: "NATAL NA VICE — O assalto final de 2026",
    description:
      "24 de Dezembro, 20h00. A cidade vestiu-se de neon e o velhinho voltou ao jogo.",
  },
  twitter: {
    card: "summary_large_image",
    title: "NATAL NA VICE — O assalto final de 2026",
    description:
      "24 de Dezembro, 20h00. A cidade vestiu-se de neon e o velhinho voltou ao jogo.",
  },
};

export const viewport = {
  themeColor: "#04050a",
  colorScheme: "dark",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="pt-PT"
      className={`${anton.variable} ${inter.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Marca a presença de JS antes da primeira pintura. Sem esta classe
            todo o conteúdo fica visível por CSS — a página degrada bem se o
            JavaScript falhar ou não correr. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.classList.add('js')`,
          }}
        />
      </head>
      <body className="bg-ink font-body antialiased">{children}</body>
    </html>
  );
}