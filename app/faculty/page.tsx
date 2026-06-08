"use client";

import React from "react";
import Link from "next/link";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { leadership, facultySections } from "@/lib/data/faculty";
import { Award, ArrowRight, ShieldCheck, Users, Search } from "lucide-react";

export default function FacultyDirectoryPage() {
  const breadcrumbs = [{ label: "Faculty Directory" }];

  return (
    <div className="flex flex-col min-h-screen">
      <PageHeader title="Faculty Directory" breadcrumbs={breadcrumbs} />

      {/* Leadership Section */}
      <Section bg="pearl" title="School Leadership" subtitle="Administrative Board" className="pb-8">
        <div className="max-w-6xl mx-auto space-y-6">
          <div className="text-center mb-8">
            <p className="text-xs text-mid max-w-lg mx-auto">
              Our administration coordinates school affairs, academic programs, and community partnerships, ensuring consistency with Jesuit standards of service.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {leadership.map((lead, idx) => (
              <Card key={idx} variant="feature" className="p-6 bg-lavender/30 border-l-4 border-gold text-center flex flex-col items-center shadow-card">
                <div className="w-24 h-24 rounded-full bg-pearl border-2 border-gold p-0.5 flex items-center justify-center overflow-hidden mb-4 shrink-0 shadow-card">
                  <div className="w-full h-full rounded-full bg-lavender flex items-center justify-center font-display font-bold text-lg text-gold border border-gold/20">
                    {lead.initials}
                  </div>
                </div>
                <h4 className="font-display font-bold text-dark text-base mb-1">
                  {lead.name}
                </h4>
                <p className="text-xs text-gold uppercase tracking-wider font-semibold mb-2">
                  {lead.role}
                </p>
                <p className="text-[11px] text-mid leading-relaxed font-light">
                  {lead.designation}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </Section>

      {/* Faculty Sections Directory */}
      <Section bg="seafoam" title="Faculty Departments" subtitle="Instructional Divisions" className="border-t border-gold/10">
        <div className="max-w-6xl mx-auto space-y-6">
          <div className="text-center mb-10">
            <p className="text-xs text-mid max-w-lg mx-auto">
              Select a division below to browse the list of classroom educators, subject lecturers, languages departments, and office support staff.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {facultySections.map((sec) => (
              <Card key={sec.id} variant="standard" className="flex flex-col justify-between h-full bg-pearl">
                <div>
                  <div className="bg-lavender/60 p-3 rounded-sm border border-gold/20 text-gold mb-4 inline-block">
                    <Users size={20} />
                  </div>
                  <h3 className="font-display font-bold text-dark text-base mb-2">
                    {sec.title}
                  </h3>
                  <p className="text-xs text-mid/80 leading-relaxed mb-6 font-light">
                    Browse credentials and contact parameters of our {sec.teachers.length} professional staff members in this division.
                  </p>
                </div>
                <Button href={`/faculty/${sec.id}`} variant="secondary" className="w-full text-center">
                  <span>Browse Staff</span>
                </Button>
              </Card>
            ))}
          </div>
        </div>
      </Section>
    </div>
  );
}
