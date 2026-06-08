"use client";

import React from "react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { pastPrincipals } from "@/lib/data/past-principals";
import { Award, GraduationCap, Clock } from "lucide-react";

export default function PastPrincipalsPage() {
  const breadcrumbs = [{ label: "About Us" }, { label: "Past Principals" }];

  const currentPrincipal = pastPrincipals.find((p) => p.isCurrent);
  const previousPrincipals = pastPrincipals.filter((p) => !p.isCurrent);

  return (
    <div className="flex flex-col min-h-screen">
      <PageHeader title="Past Principals" breadcrumbs={breadcrumbs} />

      {/* Featured Current Principal */}
      {currentPrincipal && (
        <Section bg="pearl" className="pb-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-8">
              <span className="font-sans text-[11px] uppercase tracking-widest text-gold font-bold block mb-1">
                Current Administration
              </span>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-dark">
                Principal In Office
              </h2>
              <div className="w-16 h-[2px] bg-gold mx-auto mt-4" />
            </div>

            <Card variant="feature" className="p-8 md:p-12 bg-lavender/40 border-l-4 border-gold shadow-hover">
              <div className="flex flex-col md:flex-row items-center gap-8">
                <div className="relative w-40 h-40 rounded-full border-4 border-gold p-1 shrink-0 bg-pearl">
                  <div className="w-full h-full rounded-full bg-lavender flex items-center justify-center overflow-hidden border border-gold/20">
                    <svg className="w-3/5 h-3/5 text-gold/80" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                    </svg>
                  </div>
                </div>
                <div>
                  <span className="font-sans text-xs text-gold uppercase tracking-wider font-semibold block">
                    {currentPrincipal.tenure}
                  </span>
                  <h3 className="font-display font-bold text-dark text-2xl mb-3">
                    {currentPrincipal.name}
                  </h3>
                  <p className="text-sm text-mid leading-relaxed mb-4">
                    {currentPrincipal.legacy}
                  </p>
                  <div className="flex items-center gap-1.5 text-xs font-sans font-bold uppercase tracking-wider text-gold">
                    <Award size={16} />
                    <span>In Office Since August 2022</span>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </Section>
      )}

      {/* Directory Grid */}
      <Section bg="seafoam" title="Roll of Past Principals" subtitle="Chronological Directory" className="border-t border-gold/10">
        <div className="max-w-6xl mx-auto space-y-6">
          <div className="text-center mb-10">
            <p className="text-xs text-mid max-w-lg mx-auto">
              We honor the Jesuit administrators and educators who guided Holy Family High School over the decades, establishing the standards of excellence we maintain today.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {previousPrincipals.map((pr, idx) => (
              <Card key={idx} variant="ivory" className="flex flex-col p-6 bg-pearl/60 border-t-2 hover:border-gold">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-16 h-16 rounded-full bg-lavender flex items-center justify-center shrink-0 border border-gold/20">
                    <svg className="w-1/2 h-1/2 text-gold/80" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                    </svg>
                  </div>
                  <div>
                    <span className="font-sans text-[10px] text-gold uppercase tracking-wider font-semibold block">
                      {pr.tenure}
                    </span>
                    <h4 className="font-display font-semibold text-dark text-sm leading-snug">
                      {pr.name}
                    </h4>
                  </div>
                </div>
                <p className="text-xs text-mid leading-relaxed flex-grow">
                  {pr.legacy}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </Section>
    </div>
  );
}
