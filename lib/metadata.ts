import type { Metadata } from "next";
import { SITE_NAME, SITE_URL } from "./site";

export const KEYWORDS = [
  "moringa leaf powder supplier India",
  "bulk moringa powder",
  "moringa leaf exporter India",
  "private label moringa",
];

// Builds matching page, Open Graph and Twitter metadata for one page.
export function pageMetadata({
  title,
  description,
  path,
  image = "/images/moringa-powder.jpg",
  imageAlt = "Moringa leaf powder in a bowl",
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
}): Metadata {
  const fullTitle = `${title} | ${SITE_NAME}`;
  return {
    title: { absolute: fullTitle },
    description,
    keywords: KEYWORDS,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: `${SITE_URL}${path}`,
      siteName: SITE_NAME,
      locale: "en_US",
      type: "website",
      images: [{ url: image, alt: imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image],
    },
  };
}
