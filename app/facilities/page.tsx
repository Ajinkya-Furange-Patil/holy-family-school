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

  // Real image references for different facilities
  const facilityImages: Record<string, string> = {
    amphitheatre: `url("https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?auto=format&fit=crop&w=600&q=80")`,
    "computer-lab": `url("https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=600&q=80")`,
    "smart-classroom": `url("https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&w=600&q=80")`,
    "science-lab": `url("https://images.unsplash.com/photo-1532187643603-ba119ca4109e?auto=format&fit=crop&w=600&q=80")`,
    "swimming-pool": `url("https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=600&q=80")`,
    "dance-room": `url("https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=600&q=80")`,
    library: `url("https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=600&q=80")`,
    "smart-board": `url("https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=600&q=80")`,
    playground: `url("https://images.unsplash.com/photo-1576267423445-b2e0074d68a4?auto=format&fit=crop&w=600&q=80")`,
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
            const bgPattern = facilityImages[fac.id] || facilityImages.playground;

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
