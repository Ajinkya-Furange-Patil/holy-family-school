import React from "react";
import Link from "next/link";
import { Mail, MapPin, Phone, ShieldAlert } from "lucide-react";

export const Footer: React.FC = () => {
  return (
    <footer className="bg-seafoam text-mid mt-auto border-t border-gold/10">
      
      {/* Primary Footer Grids */}
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        
        {/* Col 1: School Identity */}
        <div className="flex flex-col space-y-4">
          <div className="flex items-center space-x-2">
            <span className="font-display font-bold text-xl text-dark tracking-tight">
              HOLY FAMILY
            </span>
          </div>
          <p className="font-serif italic text-gold text-sm">
            "Loyalty Through Service" — Established 1944
          </p>
          <p className="text-xs font-sans leading-relaxed text-mid/90 max-w-sm">
            A premier Jesuit educational institution operating under the Roman Catholic Diocese of Bombay. Dedicated to fostering character, academic excellence, and community service.
          </p>
          <div className="pt-2 flex items-center space-x-3 text-gold">
            <a
              href="https://www.youtube.com/@holyfamilyptachannel"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 bg-pearl hover:bg-gold hover:text-pearl rounded-full shadow-card transition-smooth"
              aria-label="YouTube Channel"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.11C19.528 3.545 12 3.545 12 3.545s-7.528 0-9.388.508a3.003 3.003 0 0 0-2.11 2.11C0 8.022 0 12 0 12s0 3.978.502 5.837a3.003 3.003 0 0 0 2.11 2.11c1.86.508 9.388.508 9.388.508s7.528 0 9.388-.508a3.003 3.003 0 0 0 2.11-2.11C24 15.978 24 12 24 12s0-3.978-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
              </svg>
            </a>
            <a
              href="#"
              className="p-2 bg-pearl hover:bg-gold hover:text-pearl rounded-full shadow-card transition-smooth flex items-center justify-center text-xs font-bold font-sans uppercase tracking-wider"
              title="Download Android App"
            >
              <span className="px-1">App</span>
            </a>
          </div>
        </div>

        {/* Col 2: Quick Links */}
        <div className="flex flex-col space-y-4">
          <h3 className="font-display font-bold text-dark text-sm uppercase tracking-wider">
            Our Heritage
          </h3>
          <ul className="flex flex-col space-y-2.5 text-[13px] font-sans">
            <li>
              <Link href="/about/history" className="hover:text-gold transition-colors duration-200">
                School History & Milestones
              </Link>
            </li>
            <li>
              <Link href="/about/principals-message" className="hover:text-gold transition-colors duration-200">
                Principal's Message
              </Link>
            </li>
            <li>
              <Link href="/about/past-principals" className="hover:text-gold transition-colors duration-200">
                Past Principals List
              </Link>
            </li>
            <li>
              <Link href="/about/vision-mission" className="hover:text-gold transition-colors duration-200">
                Vision & Mission
              </Link>
            </li>
            <li>
              <Link href="/about/jesuits" className="hover:text-gold transition-colors duration-200">
                The Jesuit Tradition
              </Link>
            </li>
          </ul>
        </div>

        {/* Col 3: Academic Sections */}
        <div className="flex flex-col space-y-4">
          <h3 className="font-display font-bold text-dark text-sm uppercase tracking-wider">
            Admissions & Faculty
          </h3>
          <ul className="flex flex-col space-y-2.5 text-[13px] font-sans">
            <li>
              <Link href="/admissions" className="hover:text-gold transition-colors duration-200">
                Admissions Guidelines
              </Link>
            </li>
            <li>
              <Link href="/academics" className="hover:text-gold transition-colors duration-200">
                Academics & SSC Results
              </Link>
            </li>
            <li>
              <Link href="/faculty/secondary" className="hover:text-gold transition-colors duration-200">
                Secondary & Junior College Staff
              </Link>
            </li>
            <li>
              <Link href="/extra-curricular/house-system" className="hover:text-gold transition-colors duration-200">
                Inter-House System
              </Link>
            </li>
            <li>
              <Link href="/alumni" className="hover:text-gold transition-colors duration-200">
                Alumni Registration
              </Link>
            </li>
          </ul>
        </div>

        {/* Col 4: Contact details */}
        <div className="flex flex-col space-y-4">
          <h3 className="font-display font-bold text-dark text-sm uppercase tracking-wider">
            Contact Details
          </h3>
          <ul className="flex flex-col space-y-3.5 text-[13px] font-sans text-mid/90">
            <li className="flex items-start space-x-2.5">
              <MapPin size={16} className="text-gold mt-0.5 shrink-0" />
              <span>
                Mahakali Caves Road, Chakala, Andheri (East), Mumbai, Maharashtra 400093
              </span>
            </li>
            <li className="flex items-center space-x-2.5">
              <Phone size={16} className="text-gold shrink-0" />
              <span>+91 22 2832 1234</span>
            </li>
            <li className="flex items-start space-x-2.5">
              <Mail size={16} className="text-gold mt-0.5 shrink-0" />
              <div className="flex flex-col space-y-1">
                <a href="mailto:support@holyfamilyandheri.org" className="hover:text-gold transition-colors duration-200 break-all">
                  support@holyfamilyandheri.org
                </a>
                <a href="mailto:loyola2000@rediffmail.com" className="hover:text-gold transition-colors duration-200 break-all">
                  loyola2000@rediffmail.com
                </a>
              </div>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Fine Print bar */}
      <div className="bg-dark text-pearl/80 py-6 border-t border-gold/10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between text-xs font-sans tracking-wide text-center md:text-left gap-4">
          <div>
            <span>
              &copy; {new Date().getFullYear()} Holy Family High School &amp; Junior College. All rights reserved.
            </span>
            <span className="mx-2 hidden md:inline">|</span>
            <span className="block md:inline mt-1 md:mt-0 font-serif italic text-gold-light">
              "Loyalty Through Service"
            </span>
          </div>
          <div className="flex items-center justify-center space-x-1 opacity-80 text-pearl/70 hover:opacity-100 transition-opacity duration-200">
            <ShieldAlert size={14} className="text-gold" />
            <span>Powered by NoPaperForms Solutions Pvt. Ltd.</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
