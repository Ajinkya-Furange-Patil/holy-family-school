"use client";

import React from "react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { milestones } from "@/lib/data/history";
import { Clock, Archive, Sparkles, Award } from "lucide-react";

export default function HistoryPage() {
  const breadcrumbs = [{ label: "About Us" }, { label: "History & Heritage" }];

  return (
    <div className="flex flex-col min-h-screen">
      <PageHeader title="History &amp; Heritage" breadcrumbs={breadcrumbs} />

      {/* Intro section */}
      <Section bg="pearl">
        <div className="max-w-3xl mx-auto text-center">
          <Clock className="w-12 h-12 text-gold mx-auto mb-6 opacity-85" />
          <h2 className="text-2xl md:text-3xl font-display font-semibold text-dark mb-4">
            Over Eight Decades of Jesuit Education
          </h2>
          <p className="text-sm md:text-base text-mid leading-relaxed mb-6">
            Holy Family High School &amp; Junior College, founded in 1944, has stood as a beacon of academic distinction, moral development, and civic service in Chakala, Andheri East. Guided by the spiritual vision of St. Ignatius of Loyola and the leadership of the Society of Jesus, the school has nurtured generations of citizens.
          </p>
          <div className="h-[1px] bg-gold/30 w-32 mx-auto" />
        </div>
      </Section>

      {/* Timeline section */}
      <Section bg="seafoam" className="relative">
        <div className="max-w-4xl mx-auto relative">
          
          {/* Vertical Timeline gold bar connector */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gold/40 transform md:-translate-x-1/2 z-0" />

          <div className="space-y-12 relative z-10">
            {milestones.map((milestone, idx) => {
              const isEven = idx % 2 === 0;

              return (
                <div 
                  key={milestone.year} 
                  className={`flex flex-col md:flex-row items-stretch w-full ${isEven ? "md:flex-row-reverse" : ""}`}
                >
                  {/* Left/Right space taker for desktop */}
                  <div className="hidden md:block w-1/2 px-8" />

                  {/* Marker Dot */}
                  <div className="absolute left-4 md:left-1/2 w-8 h-8 rounded-full bg-pearl border-2 border-gold flex items-center justify-center transform -translate-x-[15px] md:-translate-x-4 z-25 shadow-card shrink-0">
                    <div className="w-3.5 h-3.5 rounded-full bg-gold" />
                  </div>

                  {/* Milestone Content Card */}
                  <div className="w-full md:w-1/2 pl-12 md:pl-0 md:px-8">
                    <Card
                      variant={milestone.highlighted ? "feature" : "ivory"}
                      className={`h-full ${milestone.highlighted ? "bg-mint border-l-4 border-gold shadow-hover" : "bg-pearl/80"}`}
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <span className="font-display font-bold text-2xl md:text-3xl text-gold">
                          {milestone.year}
                        </span>
                        {milestone.highlighted && (
                          <span className="px-2 py-0.5 bg-gold/10 text-gold text-[9px] uppercase tracking-wider font-semibold rounded-sm font-sans flex items-center gap-1">
                            <Sparkles size={8} />
                            Key Event
                          </span>
                        )}
                      </div>
                      <h4 className="font-display font-semibold text-dark text-base mb-2">
                        {milestone.title}
                      </h4>
                      <p className="text-xs md:text-sm text-mid leading-relaxed">
                        {milestone.description}
                      </p>
                    </Card>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Section>

      {/* Time Capsule Highlight section */}
      <Section bg="ivory" className="border-t border-gold/10">
        <div className="max-w-4xl mx-auto">
          <Card variant="feature" className="p-8 md:p-12 bg-pearl border-2 border-gold/30 text-center relative overflow-hidden">
            <Archive className="w-12 h-12 text-gold mx-auto mb-6" />
            <h3 className="font-display font-bold text-dark text-2xl md:text-3xl mb-4">
              The 1995 Golden Time Capsule
            </h3>
            <p className="text-sm md:text-base text-mid leading-relaxed max-w-2xl mx-auto mb-6">
              Buried in 1995 during the school's 50th anniversary celebrations, a historic time capsule rests at the foot of the Holy Family statue. It contains handwritten diaries, letters from the student cabinet of 1995, academic syllabus catalogs, old uniform badges, and photographs of the faculty of that era.
            </p>
            <div className="bg-lavender inline-block py-2 px-6 rounded-sm border border-gold/20 font-sans font-bold text-[11px] uppercase tracking-[0.2em] text-dark shadow-card">
              To be reopened in the year 2045
            </div>
          </Card>
        </div>
      </Section>
    </div>
  );
}
