import GetInTouch from "@/app/sections/Home/GetInTouch";
import ServiceDynamicIndex from "@/app/sections/Services";
import { servicesData } from "@/app/utils/services";
import { notFound } from "next/navigation";
import React from "react";

interface PageProps {
  params: {
    slug: string;
  };
}

const ServiceDynamicPage = ({ params }: PageProps) => {
  const service = servicesData.find((item) => item.slug === params.slug);

  if (!service) {
    notFound();
  }

  return (
    <>
      <ServiceDynamicIndex service={service} relatedServices={servicesData} />
      <GetInTouch />
    </>
  );
};

export default ServiceDynamicPage;
