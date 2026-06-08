"use client";

import React from "react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Users, CheckCircle2, ExternalLink, Award } from "lucide-react";

export default function PTAPage() {
  const breadcrumbs = [{ label: "Parent Teacher Association" }];

  const aims = [
    { title: "Foster Cooperation", desc: "Build a collaborative, supportive relationship between school administrators, teachers, and parents to support holistic child progress." },
    { title: "Enhance Infrastructure", desc: "Co-fund and advice on advanced campus upgrades, including interactive classroom smart boards and sports facilities." },
    { title: "Parent Counseling", desc: "Organize counseling workshops, seminars, and child health sessions conducted by professional advisors." },
    { title: "Evaluate Welfare", desc: "Represent constructive parent feedback on transportation details, fee criteria, and school lunch safety standards." },
  ];

  const committee = [
    { role: "President", name: "Fr. Andrew Rodrigues S.J. (Principal)", term: "Ex-Officio" },
    { role: "Vice President", name: "Mrs. Snehal Patil (Parent Representative)", term: "2025 - 2026" },
    { role: "Secretary", name: "Mrs. Fiona Gonsalves (Teacher Representative)", term: "2025 - 2026" },
    { role: "Joint Secretary", name: "Mr. Rajendra Kulkarni (Teacher Representative)", term: "2025 - 2026" },
    { role: "Treasurer", name: "Mr. Francis D'Costa (Office Registrar)", term: "Ex-Officio" },
    { role: "Joint Treasurer", name: "Mrs. Stella D'Souza (Teacher Representative)", term: "2025 - 2026" },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <PageHeader title="Parent Teacher Association (PTA)" breadcrumbs={breadcrumbs} />

      {/* Intro section */}
      <Section bg="pearl" className="text-center pb-6">
        <div className="max-w-3xl mx-auto">
          <Users className="w-12 h-12 text-gold mx-auto mb-6" />
          <h2 className="text-2xl md:text-3xl font-display font-semibold text-dark mb-4">
            Advancing Student Welfare Collaboratively
          </h2>
          <p className="text-sm md:text-base text-mid leading-relaxed">
            The Holy Family Parent-Teacher Association (PTA) was founded in 1961. It plays a critical role in campus policy decisions, supporting infrastructure upgrades, and coordinating student health check camps.
          </p>
          <div className="w-16 h-[2px] bg-gold mx-auto mt-6" />
        </div>
      </Section>

      {/* Aims Section */}
      <Section bg="mint" className="border-t border-gold/10">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="text-center">
            <span className="font-sans text-[11px] uppercase tracking-widest text-gold font-bold block mb-1">Our Mission</span>
            <h3 className="font-display font-bold text-dark text-2xl mb-8">
              Aims &amp; Objectives of the PTA
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {aims.map((aim, idx) => (
              <Card key={idx} variant="standard" className="bg-pearl/80 flex items-start gap-4">
                <div className="bg-lavender p-2.5 rounded-full text-gold shrink-0 border border-gold/20">
                  <CheckCircle2 size={18} />
                </div>
                <div>
                  <h4 className="font-display font-semibold text-dark text-lg md:text-xl mb-1.5">{aim.title}</h4>
                  <p className="text-sm md:text-base text-mid leading-relaxed font-light">{aim.desc}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </Section>

      {/* Committee Table Section */}
      <Section bg="seafoam" title="Managing Committee 2025" subtitle="Elected Representatives" className="border-t border-gold/10">
        <div className="max-w-4xl mx-auto">
          <div className="bg-pearl rounded-md shadow-card overflow-hidden border border-lavender/50">
            <table className="w-full text-left font-sans text-xs border-collapse">
              <thead>
                <tr className="bg-dark text-pearl uppercase tracking-wider text-[10px]">
                  <th className="py-4 px-6 font-semibold">Position</th>
                  <th className="py-4 px-6 font-semibold">Elected Member</th>
                  <th className="py-4 px-6 font-semibold">Tenure Term</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-lavender/50 text-dark">
                {committee.map((member, idx) => (
                  <tr key={idx} className="hover:bg-lavender/25 transition-colors">
                    <td className="py-4 px-6 font-bold text-gold">{member.role}</td>
                    <td className="py-4 px-6 font-semibold">{member.name}</td>
                    <td className="py-4 px-6 text-mid font-light">{member.term}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Section>

      {/* External channels */}
      <Section bg="ivory" className="border-t border-gold/10">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* YouTube Channel link */}
            <Card variant="standard" className="bg-pearl/90 p-8 flex flex-col justify-between hover:border-gold h-full">
              <div>
                <svg className="w-10 h-10 text-red-600 mb-4 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.11C19.528 3.545 12 3.545 12 3.545s-7.528 0-9.388.508a3.003 3.003 0 0 0-2.11 2.11C0 8.022 0 12 0 12s0 3.978.502 5.837a3.003 3.003 0 0 0 2.11 2.11c1.86.508 9.388.508 9.388.508s7.528 0 9.388-.508a3.003 3.003 0 0 0 2.11-2.11C24 15.978 24 12 24 12s0-3.978-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
                <h3 className="font-display font-bold text-dark text-xl md:text-2xl mb-2">PTA YouTube Channel</h3>
                <p className="text-sm md:text-base text-mid leading-relaxed mb-6 font-light">
                  Watch official Parent-Teacher Association event recordings, sports meets highlights, science exhibits presentations, and general assemblies.
                </p>
              </div>
              <a
                href="https://www.youtube.com/@holyfamilyptachannel"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gold hover:bg-gold-light text-pearl text-xs font-sans font-bold uppercase tracking-wider py-3 px-6 rounded-sm text-center flex items-center justify-center gap-2 shadow-card"
              >
                <span>Visit YouTube Channel</span>
                <ExternalLink size={14} />
              </a>
            </Card>

            {/* Portal Card */}
            <Card variant="standard" className="bg-pearl/90 p-8 flex flex-col justify-between hover:border-gold h-full">
              <div>
                <Award className="w-10 h-10 text-gold mb-4" />
                <h3 className="font-display font-bold text-dark text-xl md:text-2xl mb-2">PTA Official Website</h3>
                <p className="text-sm md:text-base text-mid leading-relaxed mb-6 font-light">
                  Access minutes of general body assemblies, project budgets, and upcoming parent-teacher coordination schedules on the centralized portal.
                </p>
              </div>
              <a
                href="#"
                className="border-2 border-gold text-gold hover:bg-gold hover:text-pearl text-xs font-sans font-bold uppercase tracking-wider py-2.5 px-6 rounded-sm text-center flex items-center justify-center gap-2"
              >
                <span>Launch PTA Portal</span>
                <ExternalLink size={14} />
              </a>
            </Card>

          </div>
        </div>
      </Section>
    </div>
  );
}
