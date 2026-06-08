"use client";

import React from "react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Compass, Sparkles, BookOpen, Clock } from "lucide-react";

export default function StIgnatiusPage() {
  const breadcrumbs = [{ label: "About Us" }, { label: "St. Ignatius of Loyola" }];

  const lifeStages = [
    { year: "1491", title: "Birth in Loyola", desc: "Born Inigo Lopez de Oñaz y Loyola in the Basque region of Spain, youngest of 13 children, entering a life of nobility." },
    { year: "1521", title: "Battle of Pamplona", desc: "Wounded by a cannonball while defending Pamplona against the French. During a long convalescence, he read books about Christ and the saints, triggering a deep spiritual conversion." },
    { year: "1522", title: "Pilgrimage & Spiritual Exercises", desc: "Spent months in prayer in a cave near Manresa. There he drafted the foundation of the 'Spiritual Exercises', a core manual of Ignatian discernment." },
    { year: "1540", title: "Founding the Society", desc: "Ordained a priest, Ignatius and companions received formal recognition from Pope Paul III, officially founding the Society of Jesus (Jesuits)." },
    { year: "1556", title: "Legacy & Feast Day", desc: "Ignatius passed away on July 31, 1556, leaving behind a network of schools and spiritual missions. July 31st remains his global Feast Day." },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <PageHeader title="St. Ignatius of Loyola" breadcrumbs={breadcrumbs} />

      {/* Intro section */}
      <Section bg="pearl" className="text-center pb-6">
        <div className="max-w-3xl mx-auto">
          <svg className="w-16 h-16 text-gold mx-auto mb-6 opacity-85" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z" />
          </svg>
          <span className="font-sans text-[11px] uppercase tracking-widest text-gold font-bold block mb-2">Founder of the Jesuits</span>
          <h2 className="text-2xl md:text-3xl font-display font-semibold text-dark mb-4">
            St. Ignatius of Loyola (1491–1556)
          </h2>
          <p className="text-sm md:text-base text-mid leading-relaxed">
            The visionary Spanish soldier-turned-spiritual guide whose teachings form the foundation of Jesuit education worldwide. He believed in finding God in all things and molding young minds into agents of positive change.
          </p>
          <div className="w-16 h-[2px] bg-gold mx-auto mt-6" />
        </div>
      </Section>

      {/* Biography Timeline */}
      <Section bg="seafoam" title="Journey of Conversion" subtitle="Timeline of His Life" className="border-t border-gold/10">
        <div className="max-w-4xl mx-auto relative">
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gold/40 transform md:-translate-x-1/2 z-0" />
          
          <div className="space-y-12 relative z-10">
            {lifeStages.map((stage, idx) => {
              const isEven = idx % 2 === 0;

              return (
                <div key={idx} className={`flex flex-col md:flex-row items-stretch w-full ${isEven ? "md:flex-row-reverse" : ""}`}>
                  <div className="hidden md:block w-1/2 px-8" />
                  
                  <div className="absolute left-4 md:left-1/2 w-8 h-8 rounded-full bg-pearl border-2 border-gold flex items-center justify-center transform -translate-x-[15px] md:-translate-x-4 z-25 shadow-card shrink-0">
                    <Clock size={14} className="text-gold" />
                  </div>

                  <div className="w-full md:w-1/2 pl-12 md:pl-0 md:px-8">
                    <Card variant="ivory" className="h-full bg-pearl/80">
                      <span className="font-display font-bold text-xl text-gold block mb-1">
                        {stage.year}
                      </span>
                      <h4 className="font-display font-semibold text-dark text-base mb-2">
                        {stage.title}
                      </h4>
                      <p className="text-xs md:text-sm text-mid leading-relaxed font-light">
                        {stage.desc}
                      </p>
                    </Card>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Section>

      {/* Legacy card */}
      <Section bg="ivory" className="border-t border-gold/10">
        <div className="max-w-4xl mx-auto">
          <Card variant="feature" className="p-8 md:p-12 bg-pearl border-2 border-gold/30 text-center relative overflow-hidden">
            <Sparkles className="w-12 h-12 text-gold mx-auto mb-6" />
            <h3 className="font-display font-bold text-dark text-2xl md:text-3xl mb-4">
              Feast of St. Ignatius — 31st July
            </h3>
            <p className="text-sm md:text-base text-mid leading-relaxed max-w-2xl mx-auto">
              Every year on July 31st, the global family of Jesuit institutions celebrates the Feast of St. Ignatius. At Holy Family High School &amp; Junior College, this is marked by Eucharistic prayers, inter-house debates centered on community service, and charity initiatives under the motto "Loyalty Through Service".
            </p>
          </Card>
        </div>
      </Section>
    </div>
  );
}
