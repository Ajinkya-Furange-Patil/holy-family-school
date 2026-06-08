"use client";

import React from "react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Compass, Lightbulb, Shield, Heart, Users, Star } from "lucide-react";

export default function VisionMissionPage() {
  const breadcrumbs = [{ label: "About Us" }, { label: "Vision & Mission" }];

  const values = [
    { icon: <Shield className="w-8 h-8 text-gold" />, title: "Loyalty through Service", desc: "Our core motto, inspiring students to remain loyal to truth, ethics, and the community." },
    { icon: <Star className="w-8 h-8 text-gold" />, title: "Academic Excellence", desc: "Ensuring deep learning, analytical competency, and stellar performance in state boards." },
    { icon: <Compass className="w-8 h-8 text-gold" />, title: "Jesuit Character Formation", desc: "Nurturing values of compassion, self-discipline, moral courage, and spiritual foundation." },
    { icon: <Heart className="w-8 h-8 text-gold" />, title: "Compassionate Leadership", desc: "Molding students into leaders who serve with sensitivity toward the vulnerable." },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <PageHeader title="Vision &amp; Mission" breadcrumbs={breadcrumbs} />

      {/* Vision Statement Section */}
      <Section bg="lavender" watermark={true} className="text-center">
        <div className="max-w-4xl mx-auto py-8">
          <Lightbulb className="w-12 h-12 text-gold mx-auto mb-6 opacity-85" />
          <span className="font-sans text-[11px] uppercase tracking-widest text-gold font-bold block mb-2">Our Vision</span>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-dark mb-6">
            The Vision of Holy Family School
          </h2>
          <p className="font-serif italic text-dark text-xl md:text-3xl leading-relaxed mb-6 font-semibold">
            "FOSTERING LEARNING | ACQUIRING EXPERIENCE | ENRICHED WITH JESUIT VALUES | TO BUILD CHARACTER AND ACADEMIC EXCELLENCE | FOR THE SERVICE OF THE NATION"
          </p>
          <div className="w-16 h-[2px] bg-gold mx-auto" />
        </div>
      </Section>

      {/* Mission Statement Section */}
      <Section bg="pearl" className="border-t border-gold/10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-6xl mx-auto items-center">
          <div className="lg:col-span-8 space-y-6">
            <span className="font-sans text-[11px] uppercase tracking-widest text-gold font-bold block mb-1">Our Mission</span>
            <h3 className="font-display font-bold text-dark text-3xl md:text-4xl mb-4">
              Our Core Educational Mission
            </h3>
            <p className="text-sm md:text-base text-mid leading-relaxed">
              We strive to create a warm, stimulating environment where students can acquire the intellectual competence, physical health, psychological balance, and moral strength needed to lead purposeful lives. 
            </p>
            <p className="text-sm md:text-base text-mid leading-relaxed">
              Inspired by the Roman Catholic Diocese of Bombay and Jesuit educational ideals, we guide our students to excel in state examinations, develop sporting and artistic talents, and cultivate a deep sense of social responsibility. We actively work to foster harmony, build character, and serve the educational needs of Andheri's diverse community.
            </p>
          </div>
          <div className="lg:col-span-4">
            <Card variant="feature" className="bg-ivory border-l-4 border-gold p-8">
              <h4 className="font-display font-semibold text-dark text-base mb-3">Jesuit Educational Ideal</h4>
              <p className="text-xs text-mid leading-relaxed">
                "Cura Personalis" (Care for the whole person). We focus on physical, emotional, and spiritual growth in tandem with academic pursuits.
              </p>
            </Card>
          </div>
        </div>
      </Section>

      {/* Core Values grid */}
      <Section bg="seafoam" title="Our Core Values" subtitle="Grounded in Service" className="border-t border-gold/10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {values.map((val, idx) => (
            <Card key={idx} variant="standard" className="bg-pearl hover:border-gold">
              <div className="p-3 bg-lavender inline-block rounded-sm border border-gold/20 mb-4 text-gold">
                {val.icon}
              </div>
              <h3 className="font-display font-bold text-dark text-base mb-2">{val.title}</h3>
              <p className="text-xs text-mid leading-relaxed">{val.desc}</p>
            </Card>
          ))}
        </div>
      </Section>
    </div>
  );
}
