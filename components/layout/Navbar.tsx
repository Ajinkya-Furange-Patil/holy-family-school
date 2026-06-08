"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, GraduationCap } from "lucide-react";

interface NavLink {
  label: string;
  href?: string;
  submenu?: { label: string; href: string }[];
}

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on path changes
  useEffect(() => {
    setMobileMenuOpen(false);
    setActiveDropdown(null);
  }, [pathname]);

  const navLinks: NavLink[] = [
    { label: "Home", href: "/" },
    {
      label: "About Us",
      submenu: [
        { label: "History & Heritage", href: "/about/history" },
        { label: "Principal's Message", href: "/about/principals-message" },
        { label: "Past Principals", href: "/about/past-principals" },
        { label: "Vision & Mission", href: "/about/vision-mission" },
        { label: "Motto & Logo", href: "/about/motto-logo" },
        { label: "School Anthem", href: "/about/anthem" },
        { label: "The Jesuit Tradition", href: "/about/jesuits" },
        { label: "St. Ignatius of Loyola", href: "/about/st-ignatius" },
      ],
    },
    {
      label: "Faculty",
      submenu: [
        { label: "Pre-Primary & Nursery", href: "/faculty/nursery" },
        { label: "Primary Staff", href: "/faculty/primary" },
        { label: "Secondary Staff", href: "/faculty/secondary" },
        { label: "Junior College Staff", href: "/faculty/jr-college" },
        { label: "Marathi Medium Staff", href: "/faculty/marathi-medium" },
        { label: "Office & Support Staff", href: "/faculty/office-support" },
      ],
    },
    {
      label: "Academics",
      submenu: [
        { label: "Curriculum Overview", href: "/academics?tab=curriculum" },
        { label: "SSC Board Toppers", href: "/academics?tab=ssc" },
        { label: "HSC Board Toppers", href: "/academics?tab=hsc" },
        { label: "Promotion Policy", href: "/academics?tab=promotion" },
      ],
    },
    {
      label: "Co-Curricular",
      submenu: [
        { label: "House System", href: "/extra-curricular/house-system" },
      ],
    },
    { label: "Facilities", href: "/facilities" },
    { label: "Admissions", href: "/admissions" },
    { label: "Alumni", href: "/alumni" },
    { label: "P.T.A.", href: "/pta" },
    { label: "Contact", href: "/contact" },
  ];

  const handleDropdownToggle = (label: string) => {
    if (activeDropdown === label) {
      setActiveDropdown(null);
    } else {
      setActiveDropdown(label);
    }
  };

  const isHeroPage = pathname === "/";

  // Navigation Backgrounds
  // Default on Home hero: transparent glass blur, text light
  // Scrolled or Inner pages: Lavender background (#E1DFEA), text dark navy (#1A1A2E)
  const navBg = !isScrolled && isHeroPage
    ? "bg-dark/40 backdrop-blur-md text-pearl border-b border-pearl/10"
    : "bg-lavender text-dark shadow-md border-b border-gold/10";

  const linkColor = !isScrolled && isHeroPage
    ? "text-pearl hover:text-gold-light"
    : "text-dark hover:text-gold";

  return (
    <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${navBg}`}>
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        
        {/* LOGO */}
        <Link href="/" className="flex items-center space-x-3 group">
          <div className="bg-gold p-2 rounded-full text-pearl group-hover:bg-gold-light transition-smooth">
            <GraduationCap size={24} />
          </div>
          <div>
            <span className="font-display font-bold text-lg md:text-xl tracking-tight block">
              HOLY FAMILY
            </span>
            <span className="text-[10px] uppercase tracking-[0.2em] font-sans block opacity-80">
              High School & Junior College
            </span>
          </div>
        </Link>

        {/* DESKTOP NAV */}
        <nav className="hidden xl:flex items-center space-x-6">
          {navLinks.map((link) => {
            const hasSubmenu = !!link.submenu;
            const isActive = link.href 
              ? pathname === link.href 
              : link.submenu 
                ? link.submenu.some(sub => pathname === sub.href || pathname.split('?')[0] === sub.href.split('?')[0])
                : false;

            return (
              <div
                key={link.label}
                className="relative group py-2"
                onMouseEnter={() => hasSubmenu && setActiveDropdown(link.label)}
                onMouseLeave={() => hasSubmenu && setActiveDropdown(null)}
              >
                {link.href ? (
                  <Link
                    href={link.href}
                    className={`font-sans font-semibold text-[12px] tracking-wider uppercase transition-smooth relative ${linkColor} ${isActive ? "text-gold font-bold" : ""}`}
                  >
                    {link.label}
                    <span className={`absolute bottom-[-6px] left-0 w-full h-[2px] bg-gold scale-x-0 transition-transform duration-300 origin-left group-hover:scale-x-100 ${isActive ? "scale-x-100" : ""}`} />
                  </Link>
                ) : (
                  <button
                    className={`font-sans font-semibold text-[12px] tracking-wider uppercase transition-smooth flex items-center space-x-1 cursor-pointer ${linkColor}`}
                  >
                    <span>{link.label}</span>
                    <ChevronDown size={12} className="group-hover:rotate-180 transition-transform duration-300" />
                  </button>
                )}

                {/* DROPDOWN FLYOUT */}
                {hasSubmenu && activeDropdown === link.label && (
                  <div className="absolute top-full left-0 mt-1 w-64 bg-pearl border-l-4 border-gold shadow-hover rounded-r-md p-4 flex flex-col space-y-2 animate-fade-in z-50 before:content-[''] before:absolute before:-top-3 before:left-0 before:w-full before:h-3 before:bg-transparent">
                    {link.submenu?.map((sub) => {
                      const isSubActive = pathname === sub.href;
                      return (
                        <Link
                          key={sub.label}
                          href={sub.href}
                          className={`font-sans text-[13px] py-1.5 px-2 hover:bg-lavender rounded-sm text-mid hover:text-dark transition-smooth ${isSubActive ? "text-gold font-semibold bg-lavender" : ""}`}
                        >
                          {sub.label}
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* HAMBURGER TOGGLE */}
        <button
          className="xl:hidden p-2 text-current focus:outline-none"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* MOBILE MENU OVERLAY */}
      {mobileMenuOpen && (
        <div className="xl:hidden fixed inset-0 top-20 bg-dark text-pearl z-40 overflow-y-auto flex flex-col p-6 animate-fade-in">
          <div className="flex flex-col space-y-4">
            {navLinks.map((link) => {
              const hasSubmenu = !!link.submenu;
              const isSubOpen = activeDropdown === link.label;

              return (
                <div key={link.label} className="border-b border-pearl/10 pb-3">
                  {link.href ? (
                    <Link
                      href={link.href}
                      className="font-sans font-medium text-sm tracking-wider uppercase text-pearl block py-2"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {link.label}
                    </Link>
                  ) : (
                    <div>
                      <button
                        className="font-sans font-medium text-sm tracking-wider uppercase text-pearl flex items-center justify-between w-full py-2 focus:outline-none"
                        onClick={() => handleDropdownToggle(link.label)}
                      >
                        <span>{link.label}</span>
                        <ChevronDown size={16} className={`transform transition-transform duration-300 ${isSubOpen ? "rotate-180" : ""}`} />
                      </button>
                      
                      {isSubOpen && (
                        <div className="pl-4 mt-2 flex flex-col space-y-2 border-l border-gold/40">
                          {link.submenu?.map((sub) => (
                            <Link
                              key={sub.label}
                              href={sub.href}
                              className="font-sans text-sm py-1.5 text-lavender hover:text-gold block transition-colors duration-200"
                              onClick={() => setMobileMenuOpen(false)}
                            >
                              {sub.label}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
};
