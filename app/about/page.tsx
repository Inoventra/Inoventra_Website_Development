import { Metadata } from "next";
import React from "react";
import AboutIndex from "../sections/About";

export const metadata: Metadata = {
  title: "About Us - Inoventra | Our Story, Mission & Vision",
  description:
    "Learn about Inoventra's mission to bridge technology and business growth. Discover our story, core values, and commitment to empowering businesses through AI automation, digital transformation, and innovative technology solutions.",
  keywords: [
    "about Inoventra",
    "company story",
    "technology company",
    "digital transformation company",
    "AI automation company",
    "business technology partner",
    "tech consulting firm",
    "digital innovation",
    "technology solutions provider",
    "business growth partner",
    "UK technology company",
    "African technology company",
    "tech mission",
    "company values",
    "technology vision",
  ],
  authors: [{ name: "Inoventra Team" }],
  creator: "Inoventra",
  publisher: "Inoventra",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://inoventra.co.uk/about",
    siteName: "Inoventra",
    title: "About Us - Inoventra | Our Story, Mission & Vision",
    description:
      "Learn about Inoventra's mission to bridge technology and business growth. Discover our story, core values, and commitment to empowering businesses through AI automation, digital transformation, and innovative technology solutions.",
    images: [
      {
        url: "https://inoventra.co.uk/images/aboutseo.png",
        width: 1200,
        height: 630,
        alt: "About Inoventra - Technology Solutions Provider",
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@Inoventra",
    creator: "@Inoventra",
    title: "About Us - Inoventra | Our Story, Mission & Vision",
    description:
      "Learn about Inoventra's mission to bridge technology and business growth. Discover our story, core values, and commitment to empowering businesses through AI automation, digital transformation, and innovative technology solutions.",
    images: ["https://inoventra.co.uk/images/aboutseo.png"],
  },
  alternates: {
    canonical: "https://inoventra.co.uk/about",
  },
  category: "Business Services",
  classification: "Technology Consulting",
  other: {
    "theme-color": "#5257f6",
    "color-scheme": "light",
    "apple-mobile-web-app-capable": "yes",
    "apple-mobile-web-app-status-bar-style": "default",
    "apple-mobile-web-app-title": "Inoventra",
    "application-name": "Inoventra",
    "msapplication-TileColor": "#5257f6",
    "msapplication-config": "/browserconfig.xml",
  },
};

const AboutPage = () => {
  return <AboutIndex />;
};

export default AboutPage;
