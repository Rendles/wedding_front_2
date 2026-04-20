import type { Metadata } from "next";
import { Playfair_Display, Inter, Caveat } from "next/font/google";
import "./globals.css";
import { SealIntro } from "./components/intro/SealIntro";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin", "cyrillic"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "cyrillic"],
  display: "swap",
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin", "cyrillic"],
  display: "swap",
});

const GROOM = "{{GROOM_NAME}}";
const BRIDE = "{{BRIDE_NAME}}";

export const metadata: Metadata = {
  metadataBase: new URL("https://example.com"), // TODO: заменить на прод-домен
  title: `${GROOM} & ${BRIDE} — 8 августа 2026`,
  description:
    "Приглашение на свадьбу — 8 августа 2026, Бишкек, ULUU-too.", // TODO: уточнить описание
  openGraph: {
    type: "website",
    locale: "ru_RU",
    title: `${GROOM} & ${BRIDE} — 8 августа 2026`,
    description:
      "Приглашение на свадьбу — 8 августа 2026, Бишкек, ULUU-too.",
    images: [
      {
        url: "/og.jpg", // TODO: заменить {{OG_IMAGE}} на 1200×630 превью
        width: 1200,
        height: 630,
        alt: `${GROOM} & ${BRIDE} — приглашение на свадьбу`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${GROOM} & ${BRIDE} — 8 августа 2026`,
    description:
      "Приглашение на свадьбу — 8 августа 2026, Бишкек, ULUU-too.",
    images: ["/og.jpg"],
  },
};

// Runs synchronously in <head>, before first paint. Adds `intro-pending` to
// <html> only when the seal hasn't been opened this session. Absence of this
// class (no-JS, revisit, or SecurityError) keeps the overlay hidden and hero
// visible — the safe default.
const introBootstrap = `
(function(){
  try {
    if (sessionStorage.getItem('invite_seal_opened') !== '1') {
      document.documentElement.classList.add('intro-pending');
    }
  } catch(e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ru"
      suppressHydrationWarning
      className={`${playfair.variable} ${inter.variable} ${caveat.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: introBootstrap }} />
      </head>
      <body className="min-h-full flex flex-col">
        <SealIntro groomInitial="A" brideInitial="M" />
        {children}
      </body>
    </html>
  );
}
