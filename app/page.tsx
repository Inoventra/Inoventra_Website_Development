import { Metadata } from "next";
import HomeIndex from "./sections/Home";

export const metadata: Metadata = {
  title:
    "Inoventra - AI-Powered Growth Solutions | Efficiency Meets Visibility",
  description:
    "Transform your business with Inoventra's AI automation, digital marketing, and ICT consulting. Cut costs, boost visibility, and scale sustainably with our innovative technology solutions.",
  keywords: [
    "AI automation",
    "digital marketing",
    "ICT consulting",
    "business automation",
    "AI chatbot",
    "digital transformation",
    "customer support automation",
    "social media marketing",
    "cloud migration",
    "business process automation",
    "AI-powered solutions",
    "digital marketing agency",
    "tech consulting",
    "business optimization",
    "AI integration",
    "business growth solutions",
    "marketing technology",
    "automation experts",
    "digital strategy",
    "business efficiency",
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
    url: "https://inoventra.co.uk",
    siteName: "Inoventra",
    title:
      "Inoventra - AI-Powered Growth Solutions | Efficiency Meets Visibility",
    description:
      "Transform your business with Inoventra's AI automation, digital marketing, and ICT consulting. Cut costs, boost visibility, and scale sustainably with our innovative technology solutions.",
    images: [
      {
        url: "https://inoventra.co.uk/images/homeseo.png",
        width: 1200,
        height: 630,
        alt: "Inoventra - AI Automation & Digital Marketing Experts",
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@Inoventra",
    creator: "@Inoventra",
    title:
      "Inoventra - AI-Powered Growth Solutions | Efficiency Meets Visibility",
    description:
      "Transform your business with Inoventra's AI automation, digital marketing, and ICT consulting. Cut costs, boost visibility, and scale sustainably with our innovative technology solutions.",
    images: ["https://inoventra.co.uk/images/homeseo.png"],
  },
  alternates: {
    canonical: "https://inoventra.co.uk",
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

export default function Home() {
  return (
    <main className="bg-dark">
      <HomeIndex />
    </main>
  );
}
