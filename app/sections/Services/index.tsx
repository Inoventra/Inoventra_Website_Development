"use client";

import Link from "next/link";
import Image from "next/image";
import type { ServiceContent } from "@/app/utils/services";
import UnderlineIcon from "@/app/components/icons/UnderlineIcon";

interface ServiceDynamicIndexProps {
  service: ServiceContent;
  relatedServices?: ServiceContent[];
}

const ServiceDynamicIndex = ({
  service,
  relatedServices = [],
}: ServiceDynamicIndexProps) => {
  const {
    heading,
    title,
    description,
    subsections,
    about,
    whyUs,
    whyInvestInTraining,
    technologiesWeOfferTrainingOn,
    callToAction,
  } = service;

  const alternativeServices = relatedServices.filter(
    (item) => item.slug !== service.slug
  );

  const scrollToGetInTouch = () => {
    const getInTouchSection = document.getElementById("contact");
    if (getInTouchSection) {
      getInTouchSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section className="relative overflow-hidden bg-dark py-28 px-6 sm:px-10 lg:px-16 text-white">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-[-200px] h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-gradient-to-br from-teal-blue/40 via-blue-light/30 to-purple-dark/40 blur-[220px]" />
        <div className="absolute left-[8%] bottom-[-120px] h-64 w-64 rounded-full bg-purple-dark/35 blur-3xl" />
        <div className="absolute right-[10%] top-[35%] h-56 w-56 rounded-full bg-blue-light/30 blur-[140px]" />
      </div>

      <div className="relative z-10 mx-auto flex flex-col md:pt-6 gap-16">
        {/** Headers section */}
        <header className="relative space-y-8 text-center overflow-hidden">
          <div className="absolute inset-0 -z-10">
            <Image
              src="/images/service.jpg"
              alt="Business meeting backdrop"
              fill
              className="object-cover "
              priority
            />
            {/* Dark overlay for text readability */}
            <div className="absolute inset-0 bg-gradient-to-b from-dark/90 via-dark/85 to-dark/90" />
          </div>

          {/* Content */}
          <div className="relative z-10 py-12 px-6 sm:px-10">
            {heading && <SectionBadge label={heading} />}
            <h1 className="text-3xl font-bold leading-tight max-w-6xl text-center mx-auto text-white sm:text-4xl lg:text-5xl mt-6">
              {title ?? heading}
            </h1>
            {description && (
              <p className="mx-auto text-base max-w-5xl leading-relaxed text-white/90 mt-4">
                {description}
              </p>
            )}

            <button
              onClick={scrollToGetInTouch}
              className="inline-flex cursor-pointer mx-auto my-6 items-center justify-center rounded-full bg-gradient-to-r from-purple-vibrant to-teal-blue px-8 py-3 text-base font-semibold text-white shadow-lg shadow-teal-blue/30 transition hover:shadow-purple-vibrant/40"
            >
              Start a project
            </button>
          </div>
        </header>

        {subsections?.length ? (
          <div id="capabilities" className="space-y-10">
            <div className="flex flex-col gap-3 mx-auto w-fit">
              <div>
                <h2 className="relative mt-3 text-3xl pt-4 text-center font-semibold text-white">
                  <span className="bg-gradient-to-r from-teal-blue via-blue-light to-purple-vibrant bg-clip-text font-extrabold text-transparent">
                    What we build &nbsp;
                  </span>

                  <span className=" w-fit inline-block font-extrabold text-white">
                    for you
                  </span>
                  <UnderlineIcon />
                </h2>
              </div>
            </div>

            <div className="flex flex-col gap-8">
              {subsections.map((subsection, index) => {
                const listBlocks: Array<{ title: string; items: string[] }> =
                  [];
                if (subsection.whatWeOffer?.length) {
                  listBlocks.push({
                    title: "What we deliver",
                    items: subsection.whatWeOffer,
                  });
                }
                if (subsection.whyChooseUs?.length) {
                  listBlocks.push({
                    title: "Why it works",
                    items: subsection.whyChooseUs,
                  });
                }
                if (subsection.ourApproach?.length) {
                  listBlocks.push({
                    title: "Our approach",
                    items: subsection.ourApproach,
                  });
                }
                if (subsection.whatYouGain?.length) {
                  listBlocks.push({
                    title: "What you gain",
                    items: subsection.whatYouGain,
                  });
                }

                const textBlocks: Array<{ title: string; content: string }> =
                  [];
                if (subsection.whoItsFor) {
                  textBlocks.push({
                    title: "Who it's for",
                    content: subsection.whoItsFor,
                  });
                }

                return (
                  <article
                    key={subsection.heading ?? `subsection-${index}`}
                    className="relative overflow-hidden rounded-md md:rounded-3xl border border-white/10 bg-navy-200/30 p-4 md:p-8 shadow-2xl shadow-black/5 backdrop-blur-xl"
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-purple-dark/10 opacity-70" />
                    <div className="relative z-10 flex flex-col gap-8 ">
                      <div className="flex-1 space-y-4">
                        <div className="flex items-center justify-between text-sm text-blue-light font-bold">
                          {/* <span>{subsection.heading}</span> */}
                          <span className="bg-gradient-to-r from-blue-light via-blue-light to-purple-300 bg-clip-text  text-transparent">
                            {subsection.heading}
                          </span>
                        </div>
                        <h3 className="text-lg md:text-2xl font-bold text-white">
                          {subsection.title}
                        </h3>
                        {subsection.description && (
                          <p className="text-base leading-relaxed text-white/75">
                            {subsection.description}
                          </p>
                        )}
                      </div>

                      <div className="flex-1 space-y-6">
                        <div className="grid gap-4 md:grid-cols-2">
                          {listBlocks.map((block) => (
                            <BulletList
                              key={`${block.title}-${subsection.heading}`}
                              title={block.title}
                              items={block.items}
                            />
                          ))}
                        </div>
                        <div className="grid gap-4">
                          {textBlocks.map((block) => (
                            <TextBlock
                              key={`${block.title}-${subsection.heading}`}
                              title={block.title}
                              content={block.content}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        ) : null}

        {about ? (
          <div className="rounded-md md:rounded-3xl border border-white/10 bg-gradient-to-br from-purple-dark/40 via-navy-200/40 to-teal-blue/20 p-4 py-8 md:p-8 text-center lg:text-left">
            <SectionBadge label="Our philosophy" />
            <p className="mt-4 text-base md:text-lg leading-relaxed text-white/80">
              {about}
            </p>
          </div>
        ) : null}

        {technologiesWeOfferTrainingOn?.length ? (
          <section className="rounded-3xl border border-white/10 bg-gradient-to-br from-purple-dark/40 via-navy-200/40 to-teal-blue/20 px-4 py-8 md:p-8">
            <div className="text-center lg:text-left">
              <SectionBadge label="Tech stacks we train on" />
            </div>
            <div className="mt-4 flex flex-wrap gap-3 pt-4">
              {technologiesWeOfferTrainingOn.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-white/20 bg-dark/40 px-5 py-2 text-sm font-medium text-white/80"
                >
                  {tech}
                </span>
              ))}
            </div>
          </section>
        ) : null}

        {whyUs ? (
          <section className="grid gap-8">
            <div className="space-y-4">
              <div className="text-center">
                <SectionBadge label="Why partner with us" />
              </div>
              <h3 className="text-2xl md:text-3xl text-center font-semibold text-white">
                {whyUs.title}
              </h3>
              <p className="text-center text-white/80">{whyUs.description}</p>
            </div>
            <ul className="space-y-4 rounded-2xl border border-white/20 bg-white/5 p-6 text-white/85">
              {whyUs.benefits?.map((benefit, index) => (
                <li
                  key={`benefit-${index}`}
                  className="flex flex-col items-start gap-3 text-sm leading-relaxed"
                >
                  <p className="flex items-center gap-3 text-white text-base">
                    <span className="mt-1 h-2 w-2 rounded-full bg-teal-blue" />
                    <span>{benefit.title}</span>
                  </p>
                  <p className="pl-6">{benefit.text}</p>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {whyInvestInTraining ? (
          <section className="grid gap-4">
            <div className="text-center">
              <SectionBadge label="Why now" />
            </div>
            <div className="mt-4 grid gap-6">
              <div className="grid gap-4">
                <h3 className="text-2xl md:text-3xl text-center max-w-3xl mx-auto font-semibold text-white">
                  {whyInvestInTraining.title}
                </h3>
                <p className="mt-3 text-center max-w-2xl mx-auto text-white/75">
                  {whyInvestInTraining.description}
                </p>
              </div>
              <ul className="space-y-3 rounded-2xl border border-white/15 bg-white/5 p-6 text-sm leading-relaxed">
                {whyInvestInTraining.reasons?.map((reason, index) => (
                  <li key={`reason-${index}`} className="flex flex-col gap-3">
                    <p className="flex items-center text- text-base gap-3">
                      <span className="text-blue-light">▹</span>
                      <span>{reason.title}</span>
                    </p>
                    <p className="pl-5  text-white/75">{reason.text}</p>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ) : null}

        {callToAction ? (
          <section className="rounded-3xl border border-white/10 bg-gradient-to-r from-teal-blue/60 via-blue-light/40 to-purple-vibrant/60 p-8 text-center">
            <p className="text-base md:text-xl font-semibold text-white">
              {callToAction}
            </p>
            <div className="mt-6 flex flex-col justify-center gap-4 sm:flex-row">
              <button
                onClick={scrollToGetInTouch}
                className="inline-flex cursor-pointer items-center justify-center rounded-full bg-white px-8 py-3 text-base font-semibold text-dark transition hover:bg-white/90"
              >
                Talk to our team
              </button>
            </div>
          </section>
        ) : null}

        {alternativeServices.length ? (
          <section className="space-y-6">
            <SectionBadge label="More ways we can help" />
            <div className="grid gap-4 md:grid-cols-2">
              {alternativeServices.map((item) => (
                <Link
                  key={item.slug}
                  href={`/services/${item.slug}`}
                  className="group rounded-2xl border border-white/10 bg-white/5 px-6 py-5 transition hover:border-white/30 hover:bg-white/10"
                >
                  <p className="text-sm uppercase tracking-wide text-white/60">
                    {item.heading}
                  </p>
                  <p className="mt-2 capitalize text-base md:text-xl font-semibold text-white group-hover:text-blue-light">
                    {item?.title?.toLowerCase() ?? item?.heading?.toLowerCase()}
                  </p>
                  <p className="mt-2 text-sm text-white/70 line-clamp-3">
                    {item.description}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        ) : null}
      </div>
    </section>
  );
};

const SectionBadge = ({ label }: { label: string }) => (
  <span className="inline-flex items-center rounded-full border border-white/20 bg-white/5 px-4 py-1 text-xs font-medium uppercase tracking-widest text-white/70">
    {label}
  </span>
);

const BulletList = ({ title, items }: { title: string; items: string[] }) => (
  <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
    <p className="text-xs font-semibold uppercase tracking-wide text-white">
      {title}
    </p>
    <ul className="mt-3 space-y-2 text-sm text-white/70">
      {items.map((item, index) => (
        <li key={`${title}-${index}`} className="flex gap-2">
          <span className="text-teal-blue">•</span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  </div>
);

const TextBlock = ({ title, content }: { title: string; content: string }) => (
  <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
    <p className="text-xs font-semibold uppercase tracking-wide text-white">
      {title}
    </p>
    <p className="mt-2 text-sm text-white/80">{content}</p>
  </div>
);

export default ServiceDynamicIndex;
