"use client";

import FacebookIcon from "../icons/FacebookIcon";
import LinkedInIcon from "../icons/LinkedInIcon";
import InstagramIcon from "../icons/InstagramIcon";
import { usePathname, useRouter } from "next/navigation";
import EmailAtIcon from "../icons/EmailAtIcon";
import PhoneNoIcon from "../icons/PhoneNoIcon";
import Image from "next/image";
import { EMAIL_ADDRESS } from "@/app/utils/constants";
import XIcon from "../icons/XIcon";
import { useCallback } from "react";
import Link from "next/link";

const ServicesLink = ({
  onClick,
  text,
}: {
  onClick: () => void;
  text: string;
}) => (
  <a
    onClick={onClick}
    className="text-base cursor-pointer text-white hover:text-white transition-colors"
  >
    {text}
  </a>
);

const SocialButton = ({
  label,
  icon,
  href,
}: {
  label: string;
  href: string;
  icon: React.ReactNode;
}) => (
  <a
    href={href}
    aria-label={label}
    target="_blank"
    rel="noopener noreferral"
    className=" cursor-pointer rounded-full bg-[#D0D0D01A] p-2 text-white hover:bg-white/20 transition-colors grid place-items-center"
  >
    <span className="text-sm">{icon}</span>
  </a>
);

const Footer = () => {
  const router = useRouter();
  const pathname = usePathname();

  const scrollToSection = useCallback(
    (sectionId: string) => {
      if (pathname === "/") {
        const section = document.getElementById(sectionId);
        if (section) {
          const headerHeight = window.innerWidth >= 1024 ? 120 : 100;
          const elementTop = section.offsetTop - headerHeight;

          window.scrollTo({
            top: elementTop,
            behavior: "smooth",
          });
        }
      } else {
        router.push("/");
        sessionStorage.setItem("scrollToSection", sectionId);
      }
    },
    [pathname, router]
  );

  return (
    <footer className="bg-gradient-to-r from-purple-dark via-purple-dark to-purple-vibrant text-white">
      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/447923830034"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-5 right-5 z-50 inline-flex h-14 w-14 items-center transition-transform duration-300 hover:scale-105 justify-center text-white shadow-lg hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-white/40"
      >
        <Image
          src="/images/whatsapp.png"
          fill
          alt=""
          className=" h-full w-full"
        />
      </a>

      <div className="container mx-auto px-6 lg:px-8 py-12 grid gap-16 items-start lg:grid-cols-12">
        {/* Brand and CTA */}
        <div className="lg:col-span-6 flex flex-col gap-1 ">
          <Link
            href="/"
            className={`text-xl mb-2 flex items-center gap-2 font-bold text-white  pr-8 tracking-wide`}
          >
            <Image src="/images/icon.PNG" alt="" width={40} height={40} />
            <span className="text-lg bg-gradient-to-b from-white  to-white/80 bg-clip-text text-transparent">
              Inoventra
            </span>
          </Link>

          <p className="text-sm text-white ">
            Your partner for visibility, efficiency, and <br />
            sustainable growth in the digital age.
          </p>
          <div className="flex flex-col gap-4 mt-6">
            <div className="flex items-center gap-3">
              <EmailAtIcon />
              <a
                className="text-white underline"
                href={`mailto:${EMAIL_ADDRESS}`}
              >
                {EMAIL_ADDRESS}
              </a>
            </div>

            {/* <div className="flex items-center gap-3">
              <PhoneNoIcon />
              <p>Nigeria: +234 902 ++++</p>
            </div> */}
            <div className="flex items-center gap-3">
              <PhoneNoIcon />
              <p>+44 7923 830034</p>
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-white/10">
            <h5 className="text-sm font-semibold text-white/90 mb-3">
              Business Address:
            </h5>
            <address className="text-sm text-white/80 not-italic leading-relaxed">
              49 Jamaica Street
              <br />
              Liverpool, Merseyside,
              <br />
              England
              <br />
              L1 0AH
              <br />
              <span className="mt-2 block">Reg No. 16829845</span>
            </address>
          </div>
        </div>

        {/* Services */}
        <div className="lg:col-span-6 grid gap-4">
          <h4 className="text-xl font-bold">Services</h4>
          <div className="grid gap-4">
            <ServicesLink
              onClick={() => scrollToSection("services")}
              text="Engineering"
            />
            <ServicesLink
              onClick={() => scrollToSection("services")}
              text="Consultancy"
            />
            <ServicesLink
              onClick={() => scrollToSection("services")}
              text="Training & Advisory"
            />
          </div>
        </div>
      </div>

      <div className="max-w-[1198px] mx-auto px-4">
        <div className="h-px bg-black-200"></div>
        <div className="py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <p className="text-white">
              © {new Date().getFullYear()} Inoventra. All rights reserved.
            </p>
            {/* <p className="text-white/20 text-xs">
              Engineered by{" "}
              <a
                href="https://github.com/mr-chidex"
                target="_blank"
                rel="noreferrer noopener"
              >
                @mrchidex
              </a>
            </p> */}
          </div>
          <div className="flex items-center gap-3">
            <SocialButton
              href="https://www.facebook.com/share/1ASVqdVaCR/?mibextid=wwXIfr"
              label="f"
              icon={<FacebookIcon />}
            />
            <SocialButton
              href="https://www.linkedin.com/company/inoventra/"
              label="l"
              icon={<LinkedInIcon />}
            />
            <SocialButton
              href="https://x.com/inoventra?s=21"
              label="t"
              icon={<XIcon className="w-6 h-6" />}
            />
            {/* <SocialButton
              href="https://www.youtube.com/@Inoventra-SL"
              label="y"
              icon={<YoutubeIcon />}
            /> */}
            <SocialButton
              href="https://www.instagram.com/inoventra?igsh=bHczemszZ2kzejdp&utm_source=qr"
              label="i"
              icon={<InstagramIcon />}
            />
          </div>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
