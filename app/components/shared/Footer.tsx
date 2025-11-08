"use client";

import FacebookIcon from "../icons/FacebookIcon";
import LinkedInIcon from "../icons/LinkedInIcon";
import InstagramIcon from "../icons/InstagramIcon";
import { usePathname, useRouter } from "next/navigation";
import YoutubeIcon from "../icons/YoutubeIcon";
import TiktokIcon from "../icons/TiktokIcon";
import EmailAtIcon from "../icons/EmailAtIcon";
import PhoneNoIcon from "../icons/PhoneNoIcon";
import Image from "next/image";

const ServicesLink = ({
  onClick,
  text,
}: {
  onClick: () => void;
  text: string;
}) => (
  <a
    onClick={onClick}
    className="text-base text-white hover:text-white transition-colors"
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

  const handleService = () => {
    if (pathname === "/") {
      const servicesSection = document.getElementById("services");
      if (servicesSection) {
        const headerHeight = window.innerWidth >= 1024 ? 120 : 100;
        const elementTop = servicesSection.offsetTop - headerHeight;

        window.scrollTo({
          top: elementTop,
          behavior: "smooth",
        });
      }
    } else {
      router.push("/");
      sessionStorage.setItem("scrollToServices", "true");
    }
  };

  return (
    <footer className="bg-dark text-white">
      <div className="container mx-auto px-6 lg:px-8 py-12 grid gap-16 lg:grid-cols-12">
        {/* Brand and CTA */}
        <div className="lg:col-span-6 flex flex-col gap-1 ">
          <Image src="/images/icon.PNG" alt="" width={40} height={40} />

          <p className="text-sm text-white ">
            Your partner for visibility, efficiency, and <br />
            sustainable growth in the digital age.
          </p>
          <div className="flex flex-col gap-4 mt-6">
            <div className="flex items-center gap-3">
              <EmailAtIcon />
              <a className="text-white underline" href={`mailto:inoventea`}>
                Inoventra
              </a>
            </div>

            <div className="flex items-center gap-3">
              <PhoneNoIcon />
              <p>Nigeria: +234 902 ++++</p>
            </div>
            <div className="flex items-center gap-3">
              <PhoneNoIcon />
              <p>US: +1 (267) ++++</p>
            </div>
          </div>
        </div>

        {/* Services */}
        <div className="lg:col-span-6 grid gap-4">
          <h4 className="text-xl font-bold">Services</h4>
          <div className="grid gap-4">
            <ServicesLink
              onClick={handleService}
              text="Digital Transformation"
            />
            <ServicesLink
              onClick={handleService}
              text="Cloud Solutions & Infrastructure"
            />
            <ServicesLink
              onClick={handleService}
              text="Cyber Security & Data Protection"
            />
            <ServicesLink
              onClick={handleService}
              text="IT Strategy & Advisory Services"
            />
            <ServicesLink
              onClick={handleService}
              text="Data Analytics & Business Intelligence"
            />
            <ServicesLink onClick={handleService} text="Web Development" />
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
            <p className="text-white/20 text-xs">
              Designed by{" "}
              <a
                href="https://github.com/mr-chidex"
                target="_blank"
                rel="noreferrer noopener"
              >
                @mrchidex
              </a>
            </p>
          </div>
          <div className="flex items-center gap-3">
            <SocialButton
              href="https://www.facebook.com/Inoventra"
              label="f"
              icon={<FacebookIcon />}
            />
            <SocialButton
              href="https://www.linkedin.com/company/Inoventra"
              label="l"
              icon={<LinkedInIcon />}
            />
            <SocialButton
              href="https://www.tiktok.com/@Inoventra_"
              label="t"
              icon={<TiktokIcon />}
            />
            <SocialButton
              href="https://www.youtube.com/@Inoventra-SL"
              label="y"
              icon={<YoutubeIcon />}
            />
            <SocialButton
              href="https://instagram.com/inoventra"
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
