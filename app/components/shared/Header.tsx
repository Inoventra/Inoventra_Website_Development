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
  }: {
    href: string;
    text: string;
    pathname: string;
    mobile?: boolean;
    onLinkClick?: () => void;
  }) => {
    const isCareer = pathname === "/career" || pathname === "/career/";
    const isActive =
      text === "Services"
        ? false
        : pathname === href || pathname === href + "/";

    const activeClass = isActive
      ? `text-white ${isCareer ? "lg:text-white-250" : "lg:text-navy-800"} `
      : `text-navy-100 ${
          isCareer ? "hover:text-white-250" : "hover:text-navy-800"
        } `;
    const baseClass = mobile
      ? "block py-2 text-navy-100 hover:text-white-250"
      : "";

    // Handle Services link specially for home page scrolling
    const handleClick = (e: React.MouseEvent) => {
      if (text === "Services") {
        e.preventDefault();

        if (pathname === "/") {
          // On home page, scroll to services section
          const servicesSection = document.getElementById("services");
          if (servicesSection) {
            // Calculate header height and add offset
            const headerHeight = window.innerWidth >= 1024 ? 120 : 100;
            const elementTop = servicesSection.offsetTop - headerHeight;

            window.scrollTo({
              top: elementTop,
              behavior: "smooth",
            });
          }
        } else {
          // Navigate to home page first, then scroll to services
          router.push("/");
          // Store the intent to scroll to services
          sessionStorage.setItem("scrollToServices", "true");
        }
      }

      // Close mobile menu if this is a mobile link
      if (mobile && onLinkClick) {
        onLinkClick();
      }
    };

    return (
      <Link
        href={href}
        onClick={handleClick}
        className={`${baseClass} ${activeClass} font-normal whitespace-nowrap text-sm transition-colors`}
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
      name: "Home",
      href: "/",
    },
    {
      name: "About",
      href: "/about",
    },
    {
      name: "Services",
      href: "/",
    },
    {
      name: "Career",
      href: "/career",
    },
    {
      name: "Contact Us",
      href: "/contact-us",
    },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50  ${
        isCareer ? "bg-navy-800" : "bg-transparent border-b border-white/20"
      } backdrop-blur-md  transition-shadow duration-300 ${
        isScrolled ? "shadow-md" : "shadow-none"
      }`}
    >
      <div className="container mx-auto px-4 py-6 lg:py-8 flex justify-between items-center">
        <div className="flex gap-4 items-center">
          <Link
            href="/"
            className={`text-xl font-bold ${
              isCareer ? "text-white-250" : "text-navy-800"
            }  pr-8 tracking-wide`}
          >
            <Image src="/images/icon.PNG" alt="" width={30} height={30} />
          </Link>

          <div className="hidden lg:flex gap-4 items-center">
            {links.map((navL) => (
              <NavLink
                key={navL?.name}
                href={navL.href}
                text={navL.name}
                pathname={pathname}
              />
            ))}
          </div>
        </div>

        {/* Mobile Hamburger Menu Button */}
        <div className="lg:hidden">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-gray-500 hover:text-slate-600 focus:outline-none"
          >
            <HamburgerIcon isMobileMenuOpen={isMobileMenuOpen} />
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div className="lg:hidden">
        {/* Backdrop */}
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
          className={`fixed h-screen top-0 right-0 w-[70vw] max-w-[360px] bg-navy-800 border-l border-white/10 transform transition-transform duration-300 ease-out ${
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
            <div className="w-fit">{/* <ThemeToggle /> */}</div>
            <Link
              href="/"
              className={`text-xl w-fit font-bold pt-8 ${
                isCareer ? "text-white-250" : "text-navy-800"
              }  pr-8 tracking-wide`}
            >
              Inoventra
            </Link>
            <div className="grid gap-4 pt-8">
              {links.map((navL) => (
                <NavLink
                  key={navL?.name}
                  href={navL.href}
                  text={navL.name}
                  pathname={pathname}
                  mobile
                  onLinkClick={() => setIsMobileMenuOpen(false)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Header;
