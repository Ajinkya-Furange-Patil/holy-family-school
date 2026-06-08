"use client";

import React from "react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Award, Quote, CheckCircle2 } from "lucide-react";

export default function PrincipalsMessagePage() {
  const breadcrumbs = [{ label: "About Us" }, { label: "Principal's Message" }];

  const results = [
    { exam: "SSC English Medium", rate: "99.58%", details: "239 / 240 Students Passed" },
    { exam: "SSC Marathi Medium", rate: "100%", details: "14 / 14 Students Passed" },
    { exam: "SSC Semi-English Medium", rate: "95.71%", details: "67 / 70 Students Passed" },
    { exam: "HSC Commerce Section", rate: "100%", details: "74 Toppers & First Class" },
    { exam: "HSC Science Section", rate: "99.00%", details: "73 / 74 Students Passed" },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <PageHeader title="Principal's Message" breadcrumbs={breadcrumbs} />

      {/* Portrait & Introduction Section */}
      <Section bg="pearl" className="pb-8">
        <div className="flex flex-col items-center text-center max-w-xl mx-auto">
          {/* Circular Frame */}
          <div className="w-56 h-56 rounded-full border-4 border-gold p-2 shadow-hover mb-6">
            <div className="w-full h-full rounded-full bg-lavender flex items-center justify-center overflow-hidden border border-gold/30">
              <svg className="w-3/5 h-3/5 text-gold/80" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
              </svg>
            </div>
          </div>
          
          <h2 className="text-2xl md:text-3xl font-display font-bold text-dark mb-1">
            Fr. Andrew Rodrigues S.J.
          </h2>
          <p className="text-gold uppercase tracking-widest font-sans font-bold text-xs mb-4">
            Principal, Holy Family High School
          </p>
          <div className="w-16 h-[2px] bg-gold mb-6" />
        </div>
      </Section>

      {/* Two-Column Welcome Letter */}
      <Section bg="lavender" className="py-12 border-t border-gold/10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-6xl mx-auto">
          
          {/* Left: Pull Quote Column */}
          <div className="lg:col-span-4 flex flex-col justify-center">
            <Card variant="feature" className="bg-pearl/60 border-l-4 border-gold relative p-8">
              <Quote className="absolute top-4 left-4 w-12 h-12 text-gold/10 pointer-events-none" />
              <p className="font-serif italic text-dark text-xl md:text-2xl leading-relaxed font-semibold">
                "People of fine Character live by their values. May you all excel in life, learning to discover oneself, to lead a value-based life."
              </p>
            </Card>
          </div>

          {/* Right: Full message text */}
          <div className="lg:col-span-8 space-y-6 text-sm md:text-base leading-relaxed text-mid">
            <p>
              Dear Parents, Students, and Well-wishers,
            </p>
            <p>
              Welcome to the digital portal of Holy Family High School &amp; Junior College. As we embark upon another fruitful academic year, we renew our commitment to the values of Ignatius of Loyola and the rich heritage of Jesuit education that has shaped this institution since 1944.
            </p>
            <p>
              Our primary goal is to provide a balanced environment where academic rigor meets character building. We believe that true education does not merely load the intellect with facts, but inspires the heart to act with compassion, courage, and integrity. Our motto, <strong>"Loyalty Through Service"</strong>, guides every student to look beyond self-interest to contribute meaningfully to society and our nation.
            </p>
            <p>
              We are exceptionally proud of our students' performance in the state board examinations. These achievements are a testament to the persistent efforts of our students, the unwavering support of their parents, and the tireless dedication of our staff. As you explore our academic results outlined below, you will see a record of dedication and success.
            </p>
            <p>
              We invite you to partner with us in this noble mission of shaping minds and molding characters. May our children excel, discover their gifts, and live a life grounded in lasting values.
            </p>
            <div className="pt-4 font-display font-bold text-dark text-base">
              Yours in Education,
              <br />
              <span className="text-gold font-sans font-semibold text-sm">Fr. Andrew Rodrigues S.J.</span>
            </div>
          </div>

        </div>
      </Section>

      {/* Results Highlight grid */}
      <Section bg="ivory" title="Academic Milestones (2025-2026)" subtitle="Our Accomplishments" className="border-t border-gold/10">
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="text-center mb-8">
            <p className="text-xs text-mid/80 max-w-lg mx-auto">
              Our recent board result performance metrics for SSC and HSC exams show the consistent high levels of instruction across all three languages.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {results.map((res, idx) => (
              <Card key={idx} variant="standard" className="flex items-center gap-4 bg-pearl/70">
                <div className="bg-lavender p-3 rounded-full text-gold shrink-0 border border-gold/20">
                  <CheckCircle2 size={20} />
                </div>
                <div>
                  <span className="text-[10px] uppercase font-sans tracking-wider text-gold font-bold block">
                    {res.exam}
                  </span>
                  <span className="font-display font-bold text-2xl text-dark block my-0.5">
                    {res.rate}
                  </span>
                  <span className="text-xs text-mid">{res.details}</span>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </Section>
    </div>
  );
}
