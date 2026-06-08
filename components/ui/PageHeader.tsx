import React from "react";
import Link from "next/link";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeaderProps {
  title: string;
  breadcrumbs: BreadcrumbItem[];
}

export const PageHeader: React.FC<PageHeaderProps> = ({ title, breadcrumbs }) => {
  return (
    <div className="bg-dark text-pearl py-16 px-6 relative overflow-hidden border-b border-gold/20">
      <div className="absolute inset-0 opacity-10 jesuit-watermark pointer-events-none" />
      <div className="max-w-7xl mx-auto relative z-10 text-center">
        <h1 className="text-4xl md:text-6xl font-display font-bold text-pearl leading-tight mb-4">
          <span className="text-gold">{title}</span>
        </h1>
        
        <nav className="flex items-center justify-center space-x-2 text-sm font-sans tracking-wider uppercase text-lavender/80">
          <Link href="/" className="hover:text-gold transition-colors duration-200">
            Home
          </Link>
          {breadcrumbs.map((crumb, idx) => (
            <React.Fragment key={idx}>
              <span className="text-gold/60">•</span>
              {crumb.href ? (
                <Link href={crumb.href} className="hover:text-gold transition-colors duration-200">
                  {crumb.label}
                </Link>
              ) : (
                <span className="text-pearl font-semibold">{crumb.label}</span>
              )}
            </React.Fragment>
          ))}
        </nav>
      </div>
    </div>
  );
};
