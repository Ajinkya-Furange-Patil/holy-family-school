"use client";

import React, { useState, useEffect } from "react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { BookOpen, Award, CheckCircle2, AlertCircle } from "lucide-react";

export default function AcademicsPage() {
  const breadcrumbs = [{ label: "Academics" }];
  const [activeTab, setActiveTab] = useState<"curriculum" | "ssc" | "hsc" | "promotion">("curriculum");

  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const tab = params.get("tab");
      if (tab === "curriculum" || tab === "ssc" || tab === "hsc" || tab === "promotion") {
        setActiveTab(tab);
      }
    }
  }, []);

  const sscToppers = [
    { rank: "1st", name: "Mast. Aryan Parab", score: "96.40%", stream: "English Medium" },
    { rank: "2nd", name: "Miss Ananya Shetty", score: "95.80%", stream: "English Medium" },
    { rank: "3rd", name: "Mast. Soham Kadam", score: "94.20%", stream: "Semi-English Medium" },
    { rank: "4th", name: "Miss Shraddha More", score: "93.00%", stream: "Marathi Medium" },
  ];

  const hscToppers = [
    { rank: "1st", name: "Miss Tanvi Sawant", score: "97.40%", stream: "HSC Commerce" },
    { rank: "2nd", name: "Mast. Ritesh Deshmukh", score: "95.38%", stream: "HSC Science" },
    { rank: "3rd", name: "Miss Preeti Gowda", score: "94.60%", stream: "HSC Commerce" },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <PageHeader title="Academic Offerings &amp; Toppers" breadcrumbs={breadcrumbs} />

      {/* Tab controls */}
      <Section bg="pearl" className="py-8 border-b border-gold/10">
        <div className="max-w-4xl mx-auto flex flex-wrap items-center justify-center gap-4">
          {[
            { id: "curriculum", label: "Curriculum Overview" },
            { id: "ssc", label: "SSC Board Toppers" },
            { id: "hsc", label: "HSC Board Toppers" },
            { id: "promotion", label: "Promotion Policy" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`font-sans font-bold text-[11px] tracking-wider uppercase px-6 py-2.5 rounded-sm border transition-smooth ${
                activeTab === tab.id
                  ? "bg-gold text-pearl border-gold shadow-md"
                  : "bg-pearl text-mid border-lavender/50 hover:bg-lavender/40"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </Section>

      {/* Tab Contents */}
      <Section bg="seafoam">
        <div className="max-w-4xl mx-auto">
          
          {/* CURRICULUM OVERVIEW */}
          {activeTab === "curriculum" && (
            <div className="space-y-8 animate-fade-in">
              <div className="text-center max-w-2xl mx-auto mb-8">
                <BookOpen className="w-12 h-12 text-gold mx-auto mb-4" />
                <h3 className="font-display font-bold text-dark text-2xl mb-2">Our Educational Curriculums</h3>
                <p className="text-xs text-mid">We operate under the Maharashtra State Board of Secondary and Higher Secondary Education, offering three instruction streams.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <Card variant="standard" className="bg-pearl/80">
                  <span className="text-[10px] text-gold uppercase tracking-wider font-bold block mb-1">Standard Stream</span>
                  <h4 className="font-display font-bold text-dark text-lg mb-3">English Medium</h4>
                  <p className="text-xs text-mid leading-relaxed font-light">
                    Complete instruction in English from Playgroup/Nursery up to Class X, aligning with state secondary board examinations.
                  </p>
                </Card>

                <Card variant="standard" className="bg-pearl/80">
                  <span className="text-[10px] text-gold uppercase tracking-wider font-bold block mb-1">Bilingual Option</span>
                  <h4 className="font-display font-bold text-dark text-lg mb-3">Semi-English Medium</h4>
                  <p className="text-xs text-mid leading-relaxed font-light">
                    Instructs Science and Mathematics in English, while social sciences, history, and literature are taught in regional languages.
                  </p>
                </Card>

                <Card variant="standard" className="bg-pearl/80">
                  <span className="text-[10px] text-gold uppercase tracking-wider font-bold block mb-1">Vernacular Stream</span>
                  <h4 className="font-display font-bold text-dark text-lg mb-3">Marathi Medium</h4>
                  <p className="text-xs text-mid leading-relaxed font-light">
                    Instructs primary subjects in Marathi to ensure local children have access to Jesuit quality educational resources.
                  </p>
                </Card>
              </div>
            </div>
          )}

          {/* SSC BOARD TOPPERS */}
          {activeTab === "ssc" && (
            <div className="space-y-8 animate-fade-in">
              <div className="text-center max-w-2xl mx-auto mb-8">
                <Award className="w-12 h-12 text-gold mx-auto mb-4" />
                <h3 className="font-display font-bold text-dark text-2xl mb-2">SSC Roll of Honour</h3>
                <p className="text-xs text-mid">Saluting our Secondary School Certificate (SSC) toppers for their exemplary outcomes in the 2025-26 board examinations.</p>
              </div>

              <div className="bg-pearl rounded-md shadow-card overflow-hidden border border-lavender/50">
                <table className="w-full text-left font-sans text-xs border-collapse">
                  <thead>
                    <tr className="bg-dark text-pearl uppercase tracking-wider text-[10px]">
                      <th className="py-4 px-6 font-semibold">Rank</th>
                      <th className="py-4 px-6 font-semibold">Student Name</th>
                      <th className="py-4 px-6 font-semibold">Percentage</th>
                      <th className="py-4 px-6 font-semibold">Medium</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-lavender/50 text-dark">
                    {sscToppers.map((top, idx) => (
                      <tr key={idx} className="hover:bg-lavender/25 transition-colors">
                        <td className="py-4 px-6 font-bold text-gold">{top.rank}</td>
                        <td className="py-4 px-6 font-semibold">{top.name}</td>
                        <td className="py-4 px-6 font-sans font-semibold text-sm text-gold">{top.score}</td>
                        <td className="py-4 px-6 text-mid">{top.stream}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* HSC BOARD TOPPERS */}
          {activeTab === "hsc" && (
            <div className="space-y-8 animate-fade-in">
              <div className="text-center max-w-2xl mx-auto mb-8">
                <Award className="w-12 h-12 text-gold mx-auto mb-4" />
                <h3 className="font-display font-bold text-dark text-2xl mb-2">HSC Roll of Honour</h3>
                <p className="text-xs text-mid">Commending our Higher Secondary Certificate (HSC) Junior College toppers who excelled in Science and Commerce streams (2025-26).</p>
              </div>

              <div className="bg-pearl rounded-md shadow-card overflow-hidden border border-lavender/50">
                <table className="w-full text-left font-sans text-xs border-collapse">
                  <thead>
                    <tr className="bg-dark text-pearl uppercase tracking-wider text-[10px]">
                      <th className="py-4 px-6 font-semibold">Rank</th>
                      <th className="py-4 px-6 font-semibold">Student Name</th>
                      <th className="py-4 px-6 font-semibold">Percentage</th>
                      <th className="py-4 px-6 font-semibold">Stream</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-lavender/50 text-dark">
                    {hscToppers.map((top, idx) => (
                      <tr key={idx} className="hover:bg-lavender/25 transition-colors">
                        <td className="py-4 px-6 font-bold text-gold">{top.rank}</td>
                        <td className="py-4 px-6 font-semibold">{top.name}</td>
                        <td className="py-4 px-6 font-sans font-semibold text-sm text-gold">{top.score}</td>
                        <td className="py-4 px-6 text-mid">{top.stream}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* PROMOTION POLICY */}
          {activeTab === "promotion" && (
            <div className="space-y-8 animate-fade-in">
              <div className="text-center max-w-2xl mx-auto mb-8">
                <AlertCircle className="w-12 h-12 text-gold mx-auto mb-4" />
                <h3 className="font-display font-bold text-dark text-2xl mb-2">Rules &amp; Promotion Policies</h3>
                <p className="text-xs text-mid">Academic progression guidelines as prescribed by the School Managing Committee and state board regulations.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <Card variant="feature" className="bg-pearl/80 border-l-4 border-gold">
                  <h4 className="font-display font-semibold text-dark text-base mb-3 flex items-center gap-2">
                    <CheckCircle2 size={16} className="text-gold" />
                    <span>Attendance Requirement</span>
                  </h4>
                  <p className="text-xs text-mid leading-relaxed font-light">
                    Every student must secure a minimum of <strong>75% attendance</strong> across working days in each term to be eligible for annual final promotions, unless supported by certified medical clearance.
                  </p>
                </Card>

                <Card variant="feature" className="bg-pearl/80 border-l-4 border-gold">
                  <h4 className="font-display font-semibold text-dark text-base mb-3 flex items-center gap-2">
                    <CheckCircle2 size={16} className="text-gold" />
                    <span>Grading &amp; Assessment</span>
                  </h4>
                  <p className="text-xs text-mid leading-relaxed font-light">
                    Progression is evaluated based on Class Tests, Unit Assessments, and Terminal Examinations. Students must secure at least <strong>35% marks</strong> in each subject to qualify for standard promotions.
                  </p>
                </Card>
              </div>
            </div>
          )}

        </div>
      </Section>
    </div>
  );
}
