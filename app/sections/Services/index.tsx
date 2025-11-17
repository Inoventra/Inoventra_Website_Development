"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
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
        <motion.header
          className="relative space-y-8 text-center overflow-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className="absolute inset-0 -z-10"
            initial={{ scale: 1.1, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
          >
            <Image
              src="/images/service.jpg"
              alt="Business meeting backdrop"
              fill
              className="object-cover"
              priority
            />
            {/* Dark overlay for text readability */}
            <div className="absolute inset-0 bg-gradient-to-b from-dark/90 via-dark/85 to-dark/90" />
          </motion.div>

          {/* Content */}
          <div className="relative z-10 py-12 px-6 sm:px-10">
            {heading && (
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <SectionBadge label={heading} />
              </motion.div>
            )}
            <motion.h1
              className="text-3xl font-bold leading-tight max-w-6xl text-center mx-auto text-white sm:text-4xl lg:text-5xl mt-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
            >
              {title ?? heading}
            </motion.h1>
            {description && (
              <motion.p
                className="mx-auto text-base max-w-5xl leading-relaxed text-white/90 mt-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
              >
                {description}
              </motion.p>
            )}

            <motion.button
              onClick={scrollToGetInTouch}
              className="inline-flex cursor-pointer mx-auto my-6 items-center justify-center rounded-full bg-gradient-to-r from-purple-vibrant to-teal-blue px-8 py-3 text-base font-semibold text-white shadow-lg shadow-teal-blue/30 transition hover:shadow-purple-vibrant/40"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.7 }}
              whileHover={{
                scale: 1.05,
                boxShadow: "0 10px 40px rgba(115, 97, 255, 0.4)",
              }}
              whileTap={{ scale: 0.95 }}
            >
              Start a project
            </motion.button>
          </div>
        </motion.header>

        {subsections?.length ? (
          <motion.div id="capabilities" className="space-y-10">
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
                  <motion.article
                    key={subsection.heading ?? `subsection-${index}`}
                    className="relative overflow-hidden rounded-md md:rounded-3xl border border-white/10 bg-navy-200/30 p-4 md:p-8 shadow-2xl shadow-black/5 backdrop-blur-xl"
                    initial={{ opacity: 0, y: 50, scale: 0.95 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.6,
                      delay: index * 0.15,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    whileHover={{ y: -5, transition: { duration: 0.3 } }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-purple-dark/10 opacity-70" />
                    <div className="relative z-10 flex flex-col gap-8">
                      <motion.div
                        className="flex-1 space-y-4"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 0.5,
                          delay: index * 0.15 + 0.2,
                        }}
                      >
                        <div className="flex items-center justify-between text-sm text-blue-light font-bold">
                          <span className="bg-gradient-to-r from-blue-light via-blue-light to-purple-300 bg-clip-text text-transparent">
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
                      </motion.div>

                      <div className="flex-1 space-y-6">
                        <div className="grid gap-4 md:grid-cols-2">
                          {listBlocks.map((block, blockIndex) => (
                            <motion.div
                              key={`${block.title}-${subsection.heading}`}
                              initial={{ opacity: 0, scale: 0.9 }}
                              whileInView={{ opacity: 1, scale: 1 }}
                              viewport={{ once: true }}
                              transition={{
                                duration: 0.4,
                                delay: index * 0.15 + blockIndex * 0.1 + 0.3,
                              }}
                            >
                              <BulletList
                                title={block.title}
                                items={block.items}
                              />
                            </motion.div>
                          ))}
                        </div>
                        <div className="grid gap-4">
                          {textBlocks.map((block, blockIndex) => (
                            <motion.div
                              key={`${block.title}-${subsection.heading}`}
                              initial={{ opacity: 0, x: 20 }}
                              whileInView={{ opacity: 1, x: 0 }}
                              viewport={{ once: true }}
                              transition={{
                                duration: 0.5,
                                delay: index * 0.15 + blockIndex * 0.1 + 0.4,
                              }}
                            >
                              <TextBlock
                                title={block.title}
                                content={block.content}
                              />
                            </motion.div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </motion.div>
        ) : null}

        {about ? (
          <motion.div
            className="rounded-md md:rounded-3xl border border-white/10 bg-gradient-to-br from-purple-dark/40 via-navy-200/40 to-teal-blue/20 p-4 py-8 md:p-8 text-center lg:text-left"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <SectionBadge label="Our philosophy" />
            </motion.div>
            <motion.p
              className="mt-4 text-base md:text-lg leading-relaxed text-white/80"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              {about}
            </motion.p>
          </motion.div>
        ) : null}

        {technologiesWeOfferTrainingOn?.length ? (
          <motion.section
            className="rounded-3xl border border-white/10 bg-gradient-to-br from-purple-dark/40 via-navy-200/40 to-teal-blue/20 px-4 py-8 md:p-8"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
          >
            <motion.div
              className="text-center lg:text-left"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <SectionBadge label="Tech stacks we train on" />
            </motion.div>
            <div className="mt-4 flex flex-wrap gap-3 pt-4">
              {technologiesWeOfferTrainingOn.map((tech, index) => (
                <motion.span
                  key={tech}
                  className="rounded-full border border-white/20 bg-dark/40 px-5 py-2 text-sm font-medium text-white/80"
                  initial={{ opacity: 0, scale: 0.8, y: 10 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.4,
                    delay: index * 0.1,
                    ease: "easeOut",
                  }}
                  whileHover={{
                    scale: 1.1,
                    borderColor: "rgba(255,255,255,0.4)",
                  }}
                >
                  {tech}
                </motion.span>
              ))}
            </div>
          </motion.section>
        ) : null}

        {whyUs ? (
          <motion.section
            className="grid gap-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
          >
            <motion.div
              className="space-y-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="text-center">
                <SectionBadge label="Why partner with us" />
              </div>
              <h3 className="text-2xl md:text-3xl text-center font-semibold text-white">
                {whyUs.title}
              </h3>
              <p className="text-center text-white/80">{whyUs.description}</p>
            </motion.div>
            <motion.ul
              className="space-y-4 rounded-2xl border border-white/20 bg-white/5 p-6 text-white/85"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              {whyUs.benefits?.map((benefit, index) => (
                <motion.li
                  key={`benefit-${index}`}
                  className="flex flex-col items-start gap-3 text-sm leading-relaxed"
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.1,
                    ease: "easeOut",
                  }}
                  whileHover={{ x: 5, transition: { duration: 0.2 } }}
                >
                  <p className="flex items-center gap-3 text-white text-base">
                    <motion.span
                      className="mt-1 h-2 w-2 rounded-full bg-teal-blue"
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.3,
                        delay: index * 0.1 + 0.2,
                        type: "spring",
                        stiffness: 200,
                      }}
                    />
                    <span>{benefit.title}</span>
                  </p>
                  <p className="pl-6">{benefit.text}</p>
                </motion.li>
              ))}
            </motion.ul>
          </motion.section>
        ) : null}

        {whyInvestInTraining ? (
          <motion.section
            className="grid gap-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
          >
            <motion.div
              className="text-center"
              initial={{ opacity: 0, y: -10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <SectionBadge label="Why now" />
            </motion.div>
            <div className="mt-4 grid gap-6">
              <motion.div
                className="grid gap-4"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <h3 className="text-2xl md:text-3xl text-center max-w-3xl mx-auto font-semibold text-white">
                  {whyInvestInTraining.title}
                </h3>
                <p className="mt-3 text-center max-w-2xl mx-auto text-white/75">
                  {whyInvestInTraining.description}
                </p>
              </motion.div>
              <motion.ul
                className="space-y-3 rounded-2xl border border-white/15 bg-white/5 p-6 text-sm leading-relaxed"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                {whyInvestInTraining.reasons?.map((reason, index) => (
                  <motion.li
                    key={`reason-${index}`}
                    className="flex flex-col gap-3"
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.5,
                      delay: index * 0.1 + 0.4,
                      ease: "easeOut",
                    }}
                    whileHover={{ x: -5, transition: { duration: 0.2 } }}
                  >
                    <p className="flex items-center text-base gap-3">
                      <motion.span
                        className="text-blue-light"
                        initial={{ rotate: -90, opacity: 0 }}
                        whileInView={{ rotate: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 0.4,
                          delay: index * 0.1 + 0.5,
                          type: "spring",
                        }}
                      >
                        ▹
                      </motion.span>
                      <span>{reason.title}</span>
                    </p>
                    <p className="pl-5 text-white/75">{reason.text}</p>
                  </motion.li>
                ))}
              </motion.ul>
            </div>
          </motion.section>
        ) : null}

        {callToAction ? (
          <motion.section
            className="rounded-3xl border border-white/10 bg-gradient-to-r from-teal-blue/60 via-blue-light/40 to-purple-vibrant/60 p-8 text-center"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
          >
            <motion.p
              className="text-base md:text-xl font-semibold text-white"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              {callToAction}
            </motion.p>
            <div className="mt-6 flex flex-col justify-center gap-4 sm:flex-row">
              <motion.button
                onClick={scrollToGetInTouch}
                className="inline-flex cursor-pointer items-center justify-center rounded-full bg-white px-8 py-3 text-base font-semibold text-dark transition hover:bg-white/90"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                whileHover={{
                  scale: 1.05,
                  boxShadow: "0 10px 30px rgba(255, 255, 255, 0.3)",
                }}
                whileTap={{ scale: 0.95 }}
                animate={{
                  boxShadow: [
                    "0 0 0 0 rgba(255, 255, 255, 0.4)",
                    "0 0 0 8px rgba(255, 255, 255, 0)",
                    "0 0 0 0 rgba(255, 255, 255, 0)",
                  ],
                }}
                transition={{
                  duration: 0.5,
                  delay: 0.4,
                  boxShadow: {
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  },
                }}
              >
                Talk to our team
              </motion.button>
            </div>
          </motion.section>
        ) : null}

        {alternativeServices.length ? (
          <motion.section
            className="space-y-6"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
          >
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <SectionBadge label="More ways we can help" />
            </motion.div>
            <div className="grid gap-4 md:grid-cols-2">
              {alternativeServices.map((item, index) => (
                <motion.div
                  key={item.slug}
                  initial={{ opacity: 0, y: 30, scale: 0.95 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.15,
                    ease: "easeOut",
                  }}
                >
                  <Link
                    href={`/services/${item.slug}`}
                    className="group rounded-2xl border border-white/10 bg-white/5 px-6 py-5 transition hover:border-white/30 hover:bg-white/10 block"
                  >
                    <p className="text-sm uppercase tracking-wide text-white/60">
                      {item.heading}
                    </p>
                    <p className="mt-2 capitalize text-base md:text-xl font-semibold text-white group-hover:text-blue-light transition-colors">
                      {item?.title?.toLowerCase() ??
                        item?.heading?.toLowerCase()}
                    </p>
                    <p className="mt-2 text-sm text-white/70 line-clamp-3">
                      {item.description}
                    </p>
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.section>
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
  <motion.div
    className="rounded-2xl border border-white/10 bg-white/5 p-4"
    whileHover={{ borderColor: "rgba(255,255,255,0.2)", scale: 1.02 }}
    transition={{ duration: 0.2 }}
  >
    <p className="text-xs font-semibold uppercase tracking-wide text-white">
      {title}
    </p>
    <ul className="mt-3 space-y-2 text-sm text-white/70">
      {items.map((item, index) => (
        <motion.li
          key={`${title}-${index}`}
          className="flex gap-2"
          initial={{ opacity: 0, x: -10 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.3, delay: index * 0.05 }}
        >
          <motion.span
            className="text-teal-blue"
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.2,
              delay: index * 0.05,
              type: "spring",
            }}
          >
            •
          </motion.span>
          <span>{item}</span>
        </motion.li>
      ))}
    </ul>
  </motion.div>
);

const TextBlock = ({ title, content }: { title: string; content: string }) => (
  <motion.div
    className="rounded-2xl border border-white/10 bg-white/5 p-4"
    whileHover={{ borderColor: "rgba(255,255,255,0.2)", scale: 1.02 }}
    transition={{ duration: 0.2 }}
  >
    <p className="text-xs font-semibold uppercase tracking-wide text-white">
      {title}
    </p>
    <motion.p
      className="mt-2 text-sm text-white/80"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: 0.1 }}
    >
      {content}
    </motion.p>
  </motion.div>
);

export default ServiceDynamicIndex;
