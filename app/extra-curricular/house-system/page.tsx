"use client";

import React from "react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Trophy, Shield, Users, Medal } from "lucide-react";

export default function HouseSystemPage() {
  const breadcrumbs = [{ label: "Extra-Curricular" }, { label: "House System" }];

  const houses = [
    {
      name: "Gandhi House",
      color: "Yellow",
      colorClass: "border-[#F5D020] text-[#F5D020]",
      motto: '"Truth Alone Triumphs"',
      desc: "Inspired by Mahatma Gandhi. Promotes integrity, non-violence, dedication, and simplicity in academic and community tasks.",
      bgClass: "bg-[#F5D020]/5",
    },
    {
      name: "Nehru House",
      color: "Blue",
      colorClass: "border-[#2E5EAA] text-[#2E5EAA]",
      motto: '"My Country First and Last"',
      desc: "Honoring Pandit Jawaharlal Nehru. Fosters scientific temper, national integration, youth leadership, and progressive service.",
      bgClass: "bg-[#2E5EAA]/5",
    },
    {
      name: "Shivaji House",
      color: "Red",
      colorClass: "border-[#C0392B] text-[#C0392B]",
      motto: '"The Password is Courage"',
      desc: "Celebrating Chhatrapati Shivaji Maharaj. Instills physical endurance, moral courage, tactical strategy, and protective stewardship.",
      bgClass: "bg-[#C0392B]/5",
    },
    {
      name: "Tagore House",
      color: "Green",
      colorClass: "border-[#27AE60] text-[#27AE60]",
      motto: '"All men are brothers"',
      desc: "Inspired by Rabindranath Tagore. Cultivates artistic expression, literary mastery, universal brotherhood, and aesthetic harmony.",
      bgClass: "bg-[#27AE60]/5",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <PageHeader title="School House System" breadcrumbs={breadcrumbs} />

      {/* Intro section */}
      <Section bg="pearl" className="text-center pb-6">
        <div className="max-w-3xl mx-auto">
          <Trophy className="w-12 h-12 text-gold mx-auto mb-6" />
          <h2 className="text-2xl md:text-3xl font-display font-semibold text-dark mb-4">
            Foster Camaraderie &amp; Friendly Rivalry
          </h2>
          <p className="text-sm md:text-base text-mid leading-relaxed">
            Students in the Primary and Secondary sections are assigned to one of four Houses. The Inter-House shield evaluates points accumulated throughout the academic term in sports meets, debates, arts exhibitions, and science fairs.
          </p>
          <div className="w-16 h-[2px] bg-gold mx-auto mt-6" />
        </div>
      </Section>

      {/* Houses Grid */}
      <Section bg="ivory" className="border-t border-gold/10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {houses.map((house, idx) => (
            <Card
              key={idx}
              variant="ivory"
              className={`p-8 border-t-4 bg-pearl/90 shadow-card hover:shadow-hover hover:-translate-y-1 transition-smooth flex flex-col justify-between ${house.colorClass} ${house.bgClass}`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="font-sans text-[11px] uppercase tracking-wider font-bold">
                    {house.color} House
                  </span>
                  <Medal size={20} className="shrink-0" />
                </div>
                <h3 className="font-display font-bold text-dark text-2xl mb-2">
                  {house.name}
                </h3>
                <p className="font-serif italic text-gold text-base mb-4 font-semibold">
                  {house.motto}
                </p>
                <p className="text-xs md:text-sm text-mid leading-relaxed font-light">
                  {house.desc}
                </p>
              </div>
              
              <div className="mt-6 border-t border-lavender/40 pt-4 text-[10px] uppercase font-sans font-bold tracking-wider text-mid/70 flex items-center gap-1.5">
                <Users size={12} className="text-gold" />
                <span>Standard assignment in Std V</span>
              </div>
            </Card>
          ))}
        </div>
      </Section>
    </div>
  );
}
