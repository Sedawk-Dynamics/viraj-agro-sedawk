import type { Metadata } from "next";
import { Poppins, Playfair_Display } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import SiteFooter from "@/components/SiteFooter";
import IntroAnimation from "@/components/IntroAnimation";
import ChatWidget from "@/components/ChatWidget";
import JsonLd from "@/components/JsonLd";
import { pageMetadata } from "@/lib/metadata";
import { CIN, EXPORT_EMAIL, GSTIN, LEGAL_NAME, SITE_NAME, SITE_URL } from "@/lib/site";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  ...pageMetadata({
    title: "Moringa Leaf Powder Supplier from India",
    description:
      "Moringa sourcing and export from India. Quality-checked sourcing, export documentation and shipping support for global buyers.",
    path: "/",
  }),
  authors: [{ name: "Viraj Agro Naturals" }],
  creator: "Viraj Agro Naturals",
  publisher: "Viraj Agro Naturals",
  applicationName: "Viraj Agro Naturals",
  icons: { icon: "/images/logos.png" },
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
  category: "Agriculture & Export",
};

// Rebuild pages daily so the copyright year updates by itself.
export const revalidate = 86400;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const organizationLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: SITE_NAME,
    legalName: LEGAL_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/images/logo.png`,
    image: `${SITE_URL}/images/moringa-powder.jpg`,
    description:
      "Indian export trading company for moringa products. We source from manufacturers whose licences and certificates we verify.",
    email: EXPORT_EMAIL,
    telephone: "+91-8737958006",
    ...(GSTIN && { taxID: GSTIN }),
    ...(CIN && { identifier: CIN }),
    foundingDate: "2025",
    knowsAbout: ["Moringa Export", "Moringa Oleifera Products", "Agricultural Commodity Export"],
    areaServed: "Worldwide",
    address: {
      "@type": "PostalAddress",
      streetAddress: "EWS 429 A Double Storey, Barra 2",
      addressLocality: "Kanpur",
      addressRegion: "Uttar Pradesh",
      postalCode: "208027",
      addressCountry: "IN",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+91-8737958006",
      contactType: "sales",
      email: EXPORT_EMAIL,
      areaServed: "Worldwide",
      availableLanguage: ["English", "Hindi"],
    },
    sameAs: [
      "https://www.instagram.com/virajagronaturals/",
      "https://www.facebook.com/virajnaturals/",
      "https://www.linkedin.com/company/viraj-agro-naturals-private-limited",
      "https://x.com/virajnaturals",
    ],
  };

  const websiteLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: "Viraj Agro Naturals",
    publisher: { "@id": `${SITE_URL}/#organization` },
    inLanguage: "en",
  };

  return (
    <html lang="en" className={`${poppins.variable} ${playfair.variable}`}>
      <body>
        <JsonLd data={organizationLd} />
        <JsonLd data={websiteLd} />
        <Navbar />
        <main className="bg-white text-[#27313B]">{children}</main>
        <SiteFooter />
        <IntroAnimation />
        <ChatWidget />
      </body>
    </html>
  );
}
