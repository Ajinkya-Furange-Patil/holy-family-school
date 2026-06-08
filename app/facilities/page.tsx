"use client";

import React, { useState } from "react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { facilities } from "@/lib/data/facilities";
import { Compass, Sparkles, Building, Maximize2, X } from "lucide-react";

export default function FacilitiesPage() {
  const breadcrumbs = [{ label: "Facilities" }];
  const [selectedFacility, setSelectedFacility] = useState<typeof facilities[0] | null>(null);

  // SVG patterns for different facilities
  const svgPatterns: Record<string, string> = {
    amphitheatre: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' fill='%231A1A2E'/%3E%3Ccircle cx='50' cy='100' r='80' fill='none' stroke='%238B6F47' stroke-opacity='0.15' stroke-width='2'/%3E%3Ccircle cx='50' cy='100' r='60' fill='none' stroke='%238B6F47' stroke-opacity='0.15' stroke-width='2'/%3E%3Ccircle cx='50' cy='100' r='40' fill='none' stroke='%238B6F47' stroke-opacity='0.15' stroke-width='2'/%3E%3C/svg%3E")`,
    "computer-lab": `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' fill='%231A1A2E'/%3E%3Cpath d='M10,10 L90,10 L90,70 L10,70 Z M30,80 L70,80 M50,70 L50,80' fill='none' stroke='%238B6F47' stroke-opacity='0.15' stroke-width='2'/%3E%3C/svg%3E")`,
    "smart-classroom": `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' fill='%231A1A2E'/%3E%3Cpath d='M20,20 L80,20 L80,60 L20,60 Z M10,80 L90,80' fill='none' stroke='%238B6F47' stroke-opacity='0.15' stroke-width='2'/%3E%3Ccircle cx='50' cy='40' r='8' fill='none' stroke='%238B6F47' stroke-opacity='0.15' stroke-width='2'/%3E%3C/svg%3E")`,
    "science-lab": `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' fill='%231A1A2E'/%3E%3Cpath d='M40,20 L60,20 M50,20 L50,50 L30,80 L70,80 Z' fill='none' stroke='%238B6F47' stroke-opacity='0.15' stroke-width='2'/%3E%3C/svg%3E")`,
    "swimming-pool": `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' fill='%231A1A2E'/%3E%3Cpath d='M0,30 Q25,20 50,30 T100,30 M0,60 Q25,50 50,60 T100,60' fill='none' stroke='%238B6F47' stroke-opacity='0.15' stroke-width='2'/%3E%3C/svg%3E")`,
    "dance-room": `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' fill='%231A1A2E'/%3E%3Ccircle cx='50' cy='35' r='12' fill='none' stroke='%238B6F47' stroke-opacity='0.15' stroke-width='2'/%3E%3Cpath d='M50,47 L50,70 L40,85 M50,70 L60,85 M30,55 L50,50 L70,55' fill='none' stroke='%238B6F47' stroke-opacity='0.15' stroke-width='2'/%3E%3C/svg%3E")`,
    library: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' fill='%231A1A2E'/%3E%3Cpath d='M20,20 L20,80 M40,20 L40,80 M60,20 L60,80 M80,20 L80,80 M20,40 L80,40 M20,60 L80,60' fill='none' stroke='%238B6F47' stroke-opacity='0.15' stroke-width='2'/%3E%3C/svg%3E")`,
    "smart-board": `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' fill='%231A1A2E'/%3E%3Crect x='15' y='15' width='70' height='50' fill='none' stroke='%238B6F47' stroke-opacity='0.15' stroke-width='2'/%3E%3Cpath d='M30,80 L70,80 M50,65 L50,80' fill='none' stroke='%238B6F47' stroke-opacity='0.15' stroke-width='2'/%3E%3C/svg%3E")`,
    playground: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' fill='%231A1A2E'/%3E%3Ccircle cx='50' cy='50' r='30' fill='none' stroke='%238B6F47' stroke-opacity='0.15' stroke-width='2'/%3E%3Cpath d='M10,50 L90,50 M50,10 L50,90' fill='none' stroke='%238B6F47' stroke-opacity='0.15' stroke-width='2'/%3E%3C/svg%3E")`,
  };

  return (
    <div className="flex flex-col min-h-screen">
      <PageHeader title="Campus Infrastructure" breadcrumbs={breadcrumbs} />

      {/* Intro section */}
      <Section bg="pearl" className="text-center pb-6">
        <div className="max-w-3xl mx-auto">
          <Building className="w-12 h-12 text-gold mx-auto mb-6" />
          <h2 className="text-2xl md:text-3xl font-display font-semibold text-dark mb-4">
            State-of-the-Art Learning Spaces
          </h2>
          <p className="text-sm md:text-base text-mid leading-relaxed">
            Our campus spans extensive laboratories, physical athletics amenities, smart classrooms, and performing arts centers. We ensure our students have premium resources for comprehensive growth.
          </p>
          <div className="w-16 h-[2px] bg-gold mx-auto mt-6" />
        </div>
      </Section>

      {/* Facilities Masonry Layout */}
      <Section bg="seafoam" className="border-t border-gold/10">
        <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8 max-w-6xl mx-auto">
          {facilities.map((fac) => {
            const bgPattern = svgPatterns[fac.id] || svgPatterns.playground;

            return (
              <div 
                key={fac.id}
                className="break-inside-avoid relative overflow-hidden rounded-md group shadow-card hover:shadow-hover hover:-translate-y-1 transition-all duration-300 border border-gold/10 bg-dark"
              >
                {/* Visual Placeholder */}
                <div 
                  className="w-full h-48 bg-cover bg-center bg-no-repeat transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-60"
                  style={{ backgroundImage: bgPattern }}
                />

                {/* Content Banner Overlay */}
                <div className="p-6 bg-dark text-pearl border-t border-gold/20 flex flex-col justify-between">
                  <div>
                    <span className="font-sans text-[10px] text-gold uppercase tracking-wider font-bold block mb-1">
                      Campus Amenity
                    </span>
                    <h3 className="font-display font-bold text-lg text-pearl mb-2 group-hover:text-gold transition-colors">
                      {fac.name}
                    </h3>
                    <p className="text-xs text-lavender/80 leading-relaxed font-light mb-4 line-clamp-2">
                      {fac.description}
                    </p>
                  </div>
                  
                  <button
                    onClick={() => setSelectedFacility(fac)}
                    className="text-gold hover:text-gold-light text-[10px] font-sans font-bold uppercase tracking-wider flex items-center gap-1 transition-colors self-start"
                  >
                    <span>View Specifications</span>
                    <Maximize2 size={12} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </Section>

      {/* Details Modal Overlay */}
      {selectedFacility && (
        <div className="fixed inset-0 bg-dark/85 backdrop-blur-sm z-50 flex items-center justify-center p-6 animate-fade-in">
          <Card 
            variant="feature" 
            className="w-full max-w-xl bg-pearl border-l-4 border-gold p-8 md:p-10 shadow-hover relative animate-[scale-up_300ms_ease-out]"
          >
            <button
              onClick={() => setSelectedFacility(null)}
              className="absolute top-4 right-4 text-dark hover:text-gold p-2 transition-colors focus:outline-none"
              aria-label="Close modal"
            >
              <X size={20} />
            </button>

            <span className="font-sans text-[10px] text-gold uppercase tracking-widest font-bold block mb-1">
              Specification Details
            </span>
            <h3 className="font-display font-bold text-dark text-2xl md:text-3xl mb-4">
              {selectedFacility.name}
            </h3>
            
            <p className="text-sm text-dark font-medium leading-relaxed mb-4">
              {selectedFacility.description}
            </p>
            <p className="text-xs md:text-sm text-mid leading-relaxed mb-6 font-light">
              {selectedFacility.extendedDescription}
            </p>

            <button
              onClick={() => setSelectedFacility(null)}
              className="font-sans font-bold text-xs uppercase tracking-wider text-pearl bg-gold hover:bg-gold-light transition-colors py-2.5 px-6 rounded-sm w-full md:w-auto"
            >
              Close Details
            </button>
          </Card>
        </div>
      )}
    </div>
  );
}
