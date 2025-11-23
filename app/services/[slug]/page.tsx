import { Metadata } from "next";
import GetInTouch from "@/app/sections/Home/GetInTouch";
import ServiceDynamicIndex from "@/app/sections/Services";
import { servicesData } from "@/app/utils/services";
import { notFound } from "next/navigation";
import React from "react";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return servicesData.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = servicesData.find((item) => item.slug === slug);

  if (!service) {
    return {
      title: "Service Not Found - Inoventra",
    };
  }

  const serviceTitle = service.title || service.heading;
  const serviceDescription =
    service.description ||
    `Explore ${serviceTitle} from Inoventra. Professional ${service.heading.toLowerCase()} solutions tailored to your business needs.`;

  const baseKeywords = [
    service.heading.toLowerCase(),
    serviceTitle?.toLowerCase() || "",
    "Inoventra",
    "technology solutions",
    "digital transformation",
    "business automation",
  ];

  if (service.slug === "engineering") {
    baseKeywords.push(
      "mobile app development",
      "web development",
      "software development",
      "custom software",
      "app development",
      "web design"
    );
  } else if (service.slug === "consultancy") {
    baseKeywords.push(
      "data analytics",
      "cloud solutions",
      "artificial intelligence",
      "AI consulting",
      "digital marketing",
      "cloud migration",
      "business intelligence"
    );
  } else if (service.slug === "training") {
    baseKeywords.push(
      "technology training",
      "professional development",
      "corporate training",
      "tech skills training",
      "digital skills",
      "workforce development"
    );
  }

  const pageUrl = `https://inoventra.co.uk/services/${service.slug}`;
  const imageUrl = "https://inoventra.co.uk/images/homeseo.png";

  return {
    title: `${serviceTitle} - Inoventra | ${service.heading}`,
    description: serviceDescription,
    keywords: baseKeywords.filter(Boolean),
    authors: [{ name: "Inoventra Team" }],
    creator: "Inoventra",
    publisher: "Inoventra",
    metadataBase: new URL("https://inoventra.co.uk"),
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
      url: pageUrl,
      siteName: "Inoventra",
      title: `${serviceTitle} - Inoventra | ${service.heading}`,
      description: serviceDescription,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: `${serviceTitle} - Inoventra Services`,
          type: "image/png",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      site: "@Inoventra",
      creator: "@Inoventra",
      title: `${serviceTitle} - Inoventra | ${service.heading}`,
      description: serviceDescription,
      images: [imageUrl],
    },
    alternates: {
      canonical: pageUrl,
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
}

const ServiceDynamicPage = async ({ params }: PageProps) => {
  const { slug } = await params;
  const service = servicesData.find((item) => item.slug === slug);

  if (!service) {
    notFound();
  }

  const serviceTitle = service.title || service.heading;
  const serviceDescription =
    service.description ||
    `Explore ${serviceTitle} from Inoventra. Professional ${service.heading.toLowerCase()} solutions tailored to your business needs.`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: serviceTitle,
    description: serviceDescription,
    provider: {
      "@type": "Organization",
      name: "Inoventra",
      url: "https://inoventra.co.uk",
      logo: "https://inoventra.co.uk/images/homeseo.png",
      sameAs: [
        "https://twitter.com/Inoventra",
        "https://www.linkedin.com/company/inoventra",
      ],
    },
    areaServed: [
      {
        "@type": "Country",
        name: "United Kingdom",
      },
      {
        "@type": "Country",
        name: "Nigeria",
      },
    ],
    serviceType: service.heading,
    url: `https://inoventra.co.uk/services/${service.slug}`,
    image: "https://inoventra.co.uk/images/homeseo.png",
    offers: {
      "@type": "Offer",
      availability: "https://schema.org/InStock",
      priceCurrency: "GBP",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ServiceDynamicIndex service={service} relatedServices={servicesData} />
      <GetInTouch />
    </>
  );
};

export default ServiceDynamicPage;
