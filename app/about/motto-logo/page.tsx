"use client";

import React from "react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Shield, Sparkles, Heart, HelpCircle } from "lucide-react";

export default function MottoLogoPage() {
  const breadcrumbs = [{ label: "About Us" }, { label: "Motto & Logo" }];

  const elements = [
    {
      title: "The Holy Family Representation",
      desc: "Centered on the crest, the representation of Mary, Joseph, and the Child Jesus signifies the sacred core of the family. It serves as our anchor for nurturing children within a protective, loving, and values-rich environment.",
      icon: <Heart className="w-6 h-6 text-gold" />,
    },
    {
      title: "The IHS Jesuit Seal",
      desc: "The monogram 'IHS' (first three letters of Jesus' name in Greek) is the historic seal of the Society of Jesus (Jesuits). This represents our spiritual heritage, devotion to Ignatian pedagogy, and our mandate to serve others.",
      icon: <Sparkles className="w-6 h-6 text-gold" />,
    },
    {
      title: "The Defensive Shield",
      desc: "The outer shield border represents moral fortitude, strength of character, and the defense of truth. It calls upon students to protect ethical ideals and show resilience in life.",
      icon: <Shield className="w-6 h-6 text-gold" />,
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <PageHeader title="Our Motto &amp; Logo" breadcrumbs={breadcrumbs} />

      {/* School Motto Block */}
      <Section bg="pearl" className="text-center">
        <div className="max-w-4xl mx-auto py-8">
          <Shield className="w-16 h-16 text-gold mx-auto mb-6" />
          <span className="font-sans text-[11px] uppercase tracking-widest text-gold font-bold block mb-2">School Motto</span>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-dark mb-4">
            LOYALTY THROUGH SERVICE
          </h2>
          <p className="text-sm md:text-base text-mid leading-relaxed max-w-xl mx-auto">
            Our motto dictates that true loyalty to God, country, and fellow human beings is expressed not in mere words, but in constructive, selfless service to our communities.
          </p>
          <div className="w-16 h-[2px] bg-gold mx-auto mt-6" />
        </div>
      </Section>

      {/* School Logo Symbology */}
      <Section bg="seafoam" title="Crest &amp; Symbolism" subtitle="Decoding Our Emblem" className="border-t border-gold/10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center max-w-6xl mx-auto">
          
          {/* Left: SVG Logo visual representation */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="bg-pearl p-8 rounded-full border-4 border-gold shadow-hover w-72 h-72 flex items-center justify-center relative">
              <svg className="w-full h-full text-gold" viewBox="0 0 100 100" fill="currentColor">
                <path d="M50,10 C27.8,10 10,27.8 10,50 C10,72.2 27.8,90 50,90 C72.2,90 90,72.2 90,50 C90,27.8 72.2,10 50,10 Z M50,16 C68.8,16 84,31.2 84,50 C84,68.8 68.8,84 50,84 C31.2,84 16,68.8 16,50 C16,31.2 31.2,16 50,16 Z" />
                <path d="M43,30 L57,30 L57,34 L43,34 Z" />
                <path d="M50,38 L50,68 C50,71.3 47.3,74 44,74 C40.7,74 38,71.3 38,68 L38,44" fill="none" stroke="currentColor" strokeWidth="4" />
                <circle cx="50" cy="50" r="8" fill="none" stroke="currentColor" strokeWidth="2" />
                <text x="50" y="81" fontFamily="Georgia" fontSize="9" fontWeight="bold" textAnchor="middle">IHS</text>
              </svg>
            </div>
          </div>

          {/* Right: Explanatory elements */}
          <div className="lg:col-span-7 space-y-6">
            <p className="text-sm md:text-base text-mid leading-relaxed">
              Every detail in the Holy Family High School crest represents a chapter of our academic philosophy, uniting community values, spiritual roots, and personal integrity.
            </p>
            
            <div className="space-y-6">
              {elements.map((el, idx) => (
                <div key={idx} className="flex gap-4">
                  <div className="p-3 bg-lavender rounded shrink-0 border border-gold/20 h-fit text-gold">
                    {el.icon}
                  </div>
                  <div>
                    <h4 className="font-display font-semibold text-dark text-base mb-1">
                      {el.title}
                    </h4>
                    <p className="text-xs md:text-sm text-mid leading-relaxed">
                      {el.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </Section>
    </div>
  );
}
