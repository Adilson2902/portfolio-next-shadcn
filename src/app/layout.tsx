import type { Metadata, Viewport } from "next";
import Script from "next/script";
import {
  JetBrains_Mono,
  Plus_Jakarta_Sans,
  Space_Grotesk,
} from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import Footer from "@/components/Footer";
import { FloatingCTA } from "@/components/FloatingCTA";
import { GlobalJsonLd } from "@/components/JsonLd";
import { World3DProvider } from "@/components/World3D/World3DContext";
import { World3DCanvas } from "@/components/World3D/World3DCanvas";
import { SpatialHUD3D } from "@/components/World3D/SpatialHUD3D";
import { profile } from "@/lib/portfolio";
import { defaultOgImage } from "@/lib/seo";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

const description =
  "Adilson Adriano — desenvolvimento de sites profissionais de alta conversão, ferramentas online, micro-SaaS, sistemas web, aplicativos mobile e interfaces 3D com entrega acelerada por Cursor, Claude, GPT e Gemini.";

export const metadata: Metadata = {
  metadataBase: new URL(profile.site),
  title: {
    default: "Adilson Adriano | Sites, Sistemas Web, Ferramentas SaaS & 3D",
    template: "%s | Adilson Adriano",
  },
  description,
  keywords: [
    "criação de sites para empresas",
    "landing page alta conversão",
    "desenvolvedor Next.js React Brasil",
    "criar calculadora online",
    "desenvolvimento micro-saas",
    "sistemas web sob medida",
    "interfaces 3D Three.js",
    "criação de site 3d",
    "desenvolvedor React Native Expo",
    "desenvolvimento rápido com IA Cursor Claude",
    "Adilson Adriano",
    "Toolspace",
    "Aura UI",
  ],
  authors: [{ name: profile.name, url: profile.site }],
  creator: profile.name,
  publisher: profile.name,
  category: "technology",
  alternates: {
    canonical: "/",
    types: { "application/rss+xml": `${profile.site}/feed.xml` },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: profile.site,
    title: "Adilson Adriano | Sites Profissionais, Sistemas Web, SaaS & 3D",
    description,
    siteName: "Adilson Adriano",
    images: [defaultOgImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "Adilson Adriano | Sites, Sistemas Web, Ferramentas SaaS & 3D",
    description,
    images: [`${profile.site}/opengraph-image`],
  },
};

export const viewport: Viewport = { themeColor: "#080412" };

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="pt-BR"
      data-theme="grape"
      className={`${spaceGrotesk.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable}`}
    >
      <body>
        <GlobalJsonLd />
        <World3DProvider>
          <World3DCanvas />
          <a className="skip-link" href="#main">
            Pular para o conteúdo
          </a>
          <Navbar />
          <main id="main" tabIndex={-1}>
            {children}
          </main>
          <Footer />
          <SpatialHUD3D />
          <FloatingCTA />
        </World3DProvider>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-2SGKSNY82F"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-2SGKSNY82F');
          `}
        </Script>
      </body>
    </html>
  );
}
