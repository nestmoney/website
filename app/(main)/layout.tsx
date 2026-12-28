import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import { Playfair_Display } from "next/font/google";
import { DM_Serif_Display } from "next/font/google";
import "../globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/sections/Footer";
import HomeOnly from "@/components/HomeOnly";
import Hero from "@/components/sections/Hero";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-accent-display",
});

const dmserifdisplay = DM_Serif_Display({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-dm-serif",
});

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  colorScheme: "dark",
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://nestmoney.in"),

  title: {
    default: "Nest Money | India's family finance app",
    template: "%s | Nest Money",
  },

  description:
    "Nest is a shared space for your family, where everyone can see finances, pay each other's bills, keep track of financial wellbeing, and more",

  keywords: [
    "nestmoney",
    "family finance app",
    "family finance app india",
    "india family finance app",
    "family finance",
    "finance app",
    "family finance app for India",
    "finance app for families",
    "family",
    "India's family finance app",
    "Indian families",
    "Indian family finance app",
    "bill track",
    "credit score",
    "Nest Money",
    "utility bills",
    "electricity bill",
    "utilities",
    "credit card",
    "credit card bills",
    "family expense tracker",
    "nest",
    "nest money",
    "nestmoney in",
    "nestmoney app",
    " nest money",
    "financial management app India",
  ],

  authors: [{ name: "Nest Money Team" }],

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

  icons: {
    icon: "/fav_icon.png",
  },

  alternates: {
    canonical: "https://nestmoney.in",
  },

  openGraph: {
    title: "Nest Money | India's family finance app",
    description:
      "Nest is a shared space for your family, where everyone can see finances, pay each other's bills, keep track of financial wellbeing, and more",
    url: "https://nestmoney.in",
    siteName: "Nest Money",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/fav_icon.png",
        alt: "Nest Money | India's family finance app",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Nest Money | India's family finance app",
    description:
      "Nest is a shared space for your family, where everyone can see finances, pay each other's bills, keep track of financial wellbeing, and more",
    images: ["/fav_icon.png"],
    creator: "@nestmoney",
  },

  other: {
    "al:ios:app_store_id": "6756575032",
    "al:ios:app_name": "Nest Money",
    "al:ios:url": "https://app.nestmoney.in",

    "al:android:package": "in.legentree.nestmoney",
    "al:android:app_name": "Nest Money",
    "al:android:url": "https://app.nestmoney.in",

    "al:web:url": "https://nestmoney.in",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${poppins.variable} ${playfair.variable} ${dmserifdisplay.variable} scroll-smooth`}>
      <body className="font-sans antialiased bg-secondary text-secondary">
        <Navbar />
        <HomeOnly>
          <Hero />
        </HomeOnly>
        <div className="bg-bg rounded-[30px] lg:rounded-[42px] overflow-clip">
          {children}
        </div>
        <Footer />

        {/* Structured Data for SEO */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "SoftwareApplication",
              name: "Nest Money",
              applicationCategory: "FinanceApplication",
              operatingSystem: "Web",
              description:
                "Nest is a shared space for your family, where everyone can see finances, pay each other's bills, keep track of financial wellbeing, and more",
              url: "https://nestmoney.in",
              image: "https://nestmoney.in/fav_icon.png",
              author: {
                "@type": "Organization",
                name: "Nest Money",
              },
              offers: {
                "@type": "Offer",
                price: "0",
                priceCurrency: "INR",
              },
            }),
          }}
        />
      </body>
    </html>
  );
}
