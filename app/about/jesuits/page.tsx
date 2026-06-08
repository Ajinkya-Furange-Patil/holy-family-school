"use client";

import React from "react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Compass, BookOpen, Users, Star } from "lucide-react";

export default function JesuitsPage() {
  const breadcrumbs = [{ label: "About Us" }, { label: "The Jesuit Tradition" }];

  const principles = [
    {
      title: "Ad Maiorem Dei Gloriam (AMDG)",
      desc: "Meaning 'For the Greater Glory of God'. This fundamental Jesuit motto calls for pursuing excellence in everything we do — academics, sports, community service, and personal conduct.",
      icon: <Star className="w-6 h-6 text-gold" />,
    },
    {
      title: "Cura Personalis",
      desc: "Translating to 'Care for the Whole Person'. We focus on the unique physical, emotional, and spiritual development of each child rather than treating students as numbers on a rank list.",
      icon: <Compass className="w-6 h-6 text-gold" />,
    },
    {
      title: "Magis (The More)",
      desc: "A core value of Ignatian spirituality calling for constant self-improvement and striving to do 'more' for the service of others and society.",
      icon: <BookOpen className="w-6 h-6 text-gold" />,
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <PageHeader title="The Jesuit Tradition" breadcrumbs={breadcrumbs} />

      {/* Intro Context */}
      <Section bg="pearl" className="text-center pb-6">
        <div className="max-w-3xl mx-auto">
          <Compass className="w-12 h-12 text-gold mx-auto mb-6" />
          <h2 className="text-2xl md:text-3xl font-display font-semibold text-dark mb-4">
            A Legacy of Excellence since 1540
          </h2>
          <p className="text-sm md:text-base text-mid leading-relaxed">
            The Society of Jesus (popularly known as the Jesuits) is a religious order within the Roman Catholic Church, founded by St. Ignatius of Loyola. With over 450 years of educational expertise, the Jesuits manage schools, colleges, and universities across 100+ countries, serving millions of students.
          </p>
          <div className="w-16 h-[2px] bg-gold mx-auto mt-6" />
        </div>
      </Section>

      {/* Core Characteristics */}
      <Section bg="seafoam" title="Jesuit Educational Ideals" subtitle="Core Principles" className="border-t border-gold/10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {principles.map((pr, idx) => (
            <Card key={idx} variant="standard" className="bg-pearl/80 flex flex-col hover:border-gold h-full">
              <div className="p-3 bg-lavender inline-block rounded border border-gold/20 mb-4 text-gold shrink-0 w-fit">
                {pr.icon}
              </div>
              <h3 className="font-display font-bold text-dark text-base mb-2">{pr.title}</h3>
              <p className="text-xs text-mid leading-relaxed flex-grow">{pr.desc}</p>
            </Card>
          ))}
        </div>
      </Section>

      {/* Local Impact Band */}
      <Section bg="lavender" className="border-t border-gold/10 text-center">
        <div className="max-w-4xl mx-auto py-8">
          <Users className="w-10 h-10 text-gold mx-auto mb-4 opacity-80" />
          <h3 className="font-display font-bold text-dark text-2xl mb-4">
            Jesuit Presence in Bombay Diocese
          </h3>
          <p className="text-sm md:text-base text-mid leading-relaxed max-w-2xl mx-auto">
            In Mumbai, the Jesuits manage prominent institutions such as St. Xavier's College, St. Xavier's High School, St. Stanislaus High School, and Holy Family High School (Andheri). This heritage ensures that our curriculum standards and teacher trainings adhere to proven global pedagogical guidelines.
          </p>
        </div>
      </Section>
    </div>
  );
}
