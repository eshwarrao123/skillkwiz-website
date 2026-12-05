"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { usePathname } from "next/navigation";
import SkillKwizLogo from "@/components/skillkwiz-logo";

export default function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen((prev) => !prev);
  };
  const pathname = usePathname();

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About Us" },
    { href: "/services", label: "Services" },
    { href: "/blog", label: "Blog" },
  ];

  return (
    <header className="w-full fixed top-0 left-0 z-50 pointer-events-none">
      <nav
        aria-label="Primary navigation"
        className="pointer-events-auto flex flex-col w-full md:w-[88%] lg:w-3/4 xl:w-3/5 max-w-4xl mx-auto bg-[#335f92] text-white rounded-b-3xl shadow-md"
      >
        <div className="flex items-center justify-between px-4 py-2 md:px-6 md:py-2.5 gap-4">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400 rounded-xl"
            aria-label="SkillKwiz Home"
            onClick={() => setIsMenuOpen(false)}
          >
            <SkillKwizLogo size="nav" priority />
          </Link>

          {/* Mobile Menu Button */}
          <button
            type="button"
            className="md:hidden text-white p-2 rounded-lg hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400 z-20"
            onClick={toggleMenu}
            aria-label="Toggle menu"
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex md:items-center md:justify-end md:flex-1 gap-1 lg:gap-4">
            {navLinks.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative group py-3 px-2.5 lg:px-3.5 text-sm lg:text-base whitespace-nowrap transition-colors ${
                    isActive
                      ? "text-yellow-400 font-semibold"
                      : "text-white hover:text-yellow-200"
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    className={`absolute left-0 bottom-1 w-full h-0.5 bg-gradient-to-r from-blue-600 to-yellow-400 transform origin-left transition-transform duration-300 ${
                      isActive
                        ? "scale-x-100"
                        : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  ></span>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden flex flex-col items-center py-3 px-4 bg-[#335f92] rounded-b-3xl border-t border-white/15 shadow-lg">
            {navLinks.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative group py-3 text-base w-full text-center transition-colors ${
                    isActive
                      ? "text-yellow-400 font-semibold"
                      : "text-white hover:text-yellow-200"
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  <span>{item.label}</span>
                  <span className="absolute left-1/4 right-1/4 bottom-1 w-1/2 h-0.5 bg-gradient-to-r from-blue-600 to-yellow-400 transform scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100"></span>
                </Link>
              );
            })}
          </div>
        )}
      </nav>
    </header>
  );
}
