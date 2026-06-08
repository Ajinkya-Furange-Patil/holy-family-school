"use client";

import React, { useState, use } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { facultySections } from "@/lib/data/faculty";
import { Search, ArrowLeft, Users, Mail } from "lucide-react";

interface PageProps {
  params: Promise<{ section: string }>;
}

export default function FacultySectionPage({ params }: PageProps) {
  // Resolve params using React.use for compatibility with Next.js 15 & 16
  const { section } = use(params);
  
  const currentSection = facultySections.find((s) => s.id === section);
  const [searchQuery, setSearchQuery] = useState("");

  if (!currentSection) {
    notFound();
  }

  const breadcrumbs = [
    { label: "Faculty", href: "/faculty" },
    { label: currentSection.title },
  ];

  // Filter teachers by query
  const filteredTeachers = currentSection.teachers.filter(
    (t) =>
      t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.role.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex flex-col min-h-screen">
      <PageHeader title={currentSection.title} breadcrumbs={breadcrumbs} />

      {/* Control bar section */}
      <Section bg="pearl" className="py-8 border-b border-gold/10">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <Link
            href="/faculty"
            className="text-xs font-sans font-bold uppercase tracking-wider text-gold hover:text-gold-light flex items-center gap-1.5 transition-colors self-start md:self-auto"
          >
            <ArrowLeft size={16} />
            <span>Back to Departments</span>
          </Link>

          {/* Search bar */}
          <div className="relative w-full md:w-80">
            <input
              type="text"
              placeholder="Search teachers by name or role..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-pearl border border-gold/30 rounded-sm py-2.5 pl-10 pr-4 text-xs font-sans text-dark focus:border-gold focus:outline-none placeholder-mid/50 transition-colors shadow-card"
            />
            <Search size={14} className="absolute left-3.5 top-3.5 text-gold" />
          </div>
        </div>
      </Section>

      {/* Grid listing */}
      <Section bg="seafoam">
        <div className="max-w-6xl mx-auto space-y-8">
          
          {filteredTeachers.length === 0 ? (
            <div className="text-center py-12">
              <Users className="w-12 h-12 text-gold/50 mx-auto mb-4" />
              <h3 className="font-display font-semibold text-dark text-lg mb-1">No Staff Found</h3>
              <p className="text-xs text-mid">Try adjusting your search criteria.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {filteredTeachers.map((teacher, idx) => (
                <Card
                  key={idx}
                  variant="ivory"
                  className="flex flex-col items-center text-center p-6 bg-pearl/65 border-t-2 border-transparent hover:border-gold shadow-card hover:shadow-hover hover:-translate-y-1 transition-smooth"
                >
                  {/* Portrait Circle initials avatar */}
                  <div className="w-20 h-20 rounded-full border-2 border-gold p-0.5 mb-4 shrink-0 shadow-card">
                    <div className="w-full h-full rounded-full bg-lavender flex items-center justify-center font-display font-bold text-lg text-gold border border-gold/20 select-none">
                      {teacher.initials}
                    </div>
                  </div>

                  <h4 className="font-display font-semibold text-dark text-sm leading-snug mb-1">
                    {teacher.name}
                  </h4>
                  <p className="text-xs text-gold uppercase tracking-wider font-semibold mb-4">
                    {teacher.role}
                  </p>

                  <div className="w-8 h-[1px] bg-gold/30 mb-4" />

                  {/* Standard contact placeholder */}
                  <div className="flex items-center gap-1.5 text-[10px] uppercase font-sans font-bold tracking-wider text-mid/70">
                    <Mail size={12} className="text-gold" />
                    <span>Contact Teacher</span>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      </Section>
    </div>
  );
}
