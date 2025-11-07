"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import PlusIcon from "../icons/PlusIcon";
import HamburgerIcon from "../icons/Hamburger";
import Image from "next/image";

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const isCareer = pathname === "/career";

  const NavLink = ({
    href,
    text,
    pathname,
    mobile = false,
    onLinkClick,
    scrollToServices = false,
  }: {
    href: string;
    text: string;
    pathname: string;
    mobile?: boolean;
    onLinkClick?: () => void;
    scrollToServices?: boolean;
  }) => {
    const isActive = scrollToServices
      ? false
      : pathname === href || pathname === href + "/";

    const activeClass = isActive ? `text-white  ` : `text-white/50 `;
    const baseClass = mobile
      ? "block py-2 text-white/50 hover:text-white"
      : "hover:text-white";

    const handleClick = (e: React.MouseEvent) => {
      if (scrollToServices) {
        e.preventDefault();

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
      }

      if (mobile && onLinkClick) {
        onLinkClick();
      }
    };

    return (
      <Link
        href={href}
        onClick={handleClick}
        className={`${baseClass} ${activeClass} font-semibold whitespace-nowrap text-xs uppercase transition-colors`}
      >
        {text}
      </Link>
    );
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    {
      name: "ABOUT US",
      href: "/about",
    },
    {
      name: "SERVICES",
      href: "/",
      scrollToServices: true,
    },
    {
      name: "WHY Inoventra",
      href: "/why-inoventra",
    },
    {
      name: "CASE STUDIES",
      href: "/case-studies",
    },
    {
      name: "EXPLORE OUR SERVICES",
      href: "/services",
    },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50  bg-transparent border-b border-white/2 backdrop-blur-md  transition-shadow duration-300 ${
        isScrolled ? "shadow-md" : "shadow-none"
      }`}
    >
      <div className="px-4 py-6 lg:py-8 flex items-center">
        <div className="flex gap-4 items-center justify-between w-full">
          <Link
            href="/"
            className={`text-xl font-bold ${
              isCareer ? "text-white-250" : "text-navy-800"
            }  pr-8 tracking-wide`}
          >
            <Image src="/images/icon.PNG" alt="" width={30} height={30} />
          </Link>

          <div className="hidden lg:flex gap-10 items-center">
            {links.map((navL) => (
              <NavLink
                key={navL?.name}
                href={navL.href}
                text={navL.name}
                pathname={pathname}
                scrollToServices={navL.scrollToServices}
              />
            ))}
          </div>

          <Link
            href="/contact-us"
            className="hidden md:inline-flex bg-gradient-to-r from-teal-blue  to-purple-dark p-[1px] transition-transform hover:scale-105"
          >
            <span className=" bg-navy-900 px-6 py-2 text-xs font-bold uppercase text-white">
              Get In Touch
            </span>
          </Link>
        </div>

        {/* Mobile Hamburger Menu Button */}
        <div className="lg:hidden ml-4">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-gray-500 hover:text-slate-600 focus:outline-none"
          >
            <HamburgerIcon isMobileMenuOpen={isMobileMenuOpen} />
          </button>
        </div>
      </div>

      <div className="lg:hidden">
        <div
          onClick={() => setIsMobileMenuOpen(false)}
          className={`${
            isMobileMenuOpen
              ? "fixed inset-0 bg-black/70  backdrop-blur-md opacity-100 h-screen"
              : "pointer-events-none opacity-0"
          } transition-opacity duration-300`}
        />

        {/* Slide-in Panel */}
        <div
          className={`fixed h-screen top-0 right-0 w-[70vw] max-w-[360px] bg-purple-dark border-l border-white/10 transform transition-transform duration-300 ease-out ${
            isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex flex-col space-y-2 p-6">
            <button
              aria-label="Close menu"
              onClick={() => setIsMobileMenuOpen(false)}
              className="absolute top-4 right-4 h-10 w-10 grid place-items-center rounded-full hover:bg-white/10 focus:outline-none"
            >
              <span
                className={`text-xl font-bold transition-transform duration-300 rotate-45`}
              >
                <PlusIcon color="#fff" />
              </span>
            </button>
            <Link
              href="/"
              className={`text-xl w-fit font-bold pt-8  pr-8 tracking-wide`}
            >
              <Image src="/images/icon.PNG" alt="" width={30} height={30} />
            </Link>
            <div className="grid gap-4 pt-8">
              {links.map((navL) => (
                <NavLink
                  key={navL?.name}
                  href={navL.href}
                  text={navL.name}
                  pathname={pathname}
                  mobile
                  scrollToServices={navL.scrollToServices}
                  onLinkClick={() => setIsMobileMenuOpen(false)}
                />
              ))}
              <Link
                href="/contact-us"
                className="md:hidden inline-flex bg-gradient-to-r from-teal-blue via-blue-light to-purple-dark p-[1px] rounded-full transition-transform hover:scale-105"
              >
                <span className="rounded-full bg-navy-900 px-6 py-2 text-xs font-bold uppercase text-white">
                  Get In Touch
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Header;
