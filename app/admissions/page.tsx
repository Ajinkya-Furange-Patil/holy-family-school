"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Calendar, HelpCircle, CheckCircle, ArrowRight, User, Phone, Mail, FileText, CheckCircle2 } from "lucide-react";

const schema = z.object({
  parentName: z.string().min(2, "Parent name must be at least 2 characters"),
  childName: z.string().min(2, "Child name must be at least 2 characters"),
  grade: z.string().min(1, "Please select a grade"),
  mobile: z.string().regex(/^[6-9]\d{9}$/, "Please enter a valid 10-digit mobile number starting with 6-9"),
  email: z.string().email("Please enter a valid email address"),
  message: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

export default function AdmissionsPage() {
  const breadcrumbs = [{ label: "Admissions" }];
  const [activeTab, setActiveTab] = useState<"nursery" | "primary" | "secondary" | "junior">("nursery");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = (data: FormData) => {
    console.log("Enquiry Form Submitted:", data);
    setIsSubmitted(true);
    reset();
  };

  const steps = [
    { num: "01", title: "Enquiry Form", desc: "Submit the online enquiry details on this page to initiate contact." },
    { num: "02", title: "Application Form", desc: "Fill out the detailed application form on the NoPaperForms portal." },
    { num: "03", title: "Shortlisting", desc: "School review and scheduling of verification of certificates." },
    { num: "04", title: "Admission", desc: "Final clearance, fee collection, and uniform allotment." },
  ];

  const eligibility = {
    nursery: {
      age: "Minimum 3 years completed as of 31st December 2026.",
      docs: ["Original Birth Certificate", "Aadhar Card of Parents", "Address proof (Electricity bill/Passport)"],
    },
    primary: {
      age: "Minimum 6 years completed for Std I as of 31st December 2026.",
      docs: ["Transfer Certificate (if applicable)", "Previous Year Marksheet", "Birth Certificate & Aadhar Card"],
    },
    secondary: {
      age: "Based on previous class progression parameters.",
      docs: ["Original Transfer/School Leaving Certificate", "Aadhar Card of Child & Parents", "Passing Marksheet of previous class"],
    },
    junior: {
      age: "Successful SSC / Class X clearance.",
      docs: ["SSC Marksheet & Passing Certificate", "School Leaving Certificate", "Eligibility Certificate (for non-state board)"],
    },
  };

  const dates = [
    { event: "Enquiry Portal Opens", date: "01 Nov 2026", desc: "Online submissions open for pre-primary admissions." },
    { event: "Detailed Application Deadline", date: "15 Dec 2026", desc: "All NoPaperForms portals close for primary registrations." },
    { event: "First Shortlist Display", date: "15 Jan 2027", desc: "List displayed on campus bulletin boards & website." },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <PageHeader title="Admissions 2026-2027" breadcrumbs={breadcrumbs} />

      {/* Split Hero section */}
      <Section bg="pearl" className="pb-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch max-w-6xl mx-auto">
          
          {/* Left panel placeholder */}
          <div className="lg:col-span-6 flex flex-col justify-center bg-dark p-8 rounded-md text-pearl relative overflow-hidden border border-gold/10">
            <div className="absolute inset-0 opacity-5 jesuit-watermark pointer-events-none" />
            <span className="font-sans text-[11px] uppercase tracking-widest text-gold font-bold block mb-2">
              Academic Term 2026 - 2027
            </span>
            <h2 className="text-3xl md:text-4xl font-display font-bold !text-gold mb-6">
              Start Your Journey With Us
            </h2>
            <p className="text-xs md:text-sm text-lavender/90 leading-relaxed mb-8 font-light">
              Admissions are currently open for the Pre-Primary and Junior College streams. We use the centralized NoPaperForms application engine for registration. Follow our 4-step pipeline to secure a place for your child.
            </p>
            <div className="flex flex-wrap gap-4">
              {/* Centralized Admissions Link */}
              <a
                href="https://holyfamilyandheri.org/admissions"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gold hover:bg-gold-light text-pearl text-xs font-sans font-bold uppercase tracking-wider py-3.5 px-8 rounded-sm shadow-md transition-smooth"
              >
                Apply Online Now (NoPaperForms)
              </a>
            </div>
          </div>

          {/* Right panel admissions card */}
          <div className="lg:col-span-6">
            <Card variant="feature" className="h-full bg-mint p-8 border-l-4 border-gold">
              <h3 className="font-display font-bold text-dark text-xl mb-4">Central Contacts</h3>
              <ul className="space-y-4 text-xs font-sans text-mid">
                <li className="flex items-start gap-2.5">
                  <Mail size={16} className="text-gold shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold block text-dark">Pre-Primary &amp; Primary Section</span>
                    <a href="mailto:support@holyfamilyandheri.org" className="hover:text-gold transition-colors duration-200">
                      support@holyfamilyandheri.org
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-2.5">
                  <Mail size={16} className="text-gold shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold block text-dark">Secondary &amp; Junior College Section</span>
                    <a href="mailto:loyola2000@rediffmail.com" className="hover:text-gold transition-colors duration-200">
                      loyola2000@rediffmail.com
                    </a>
                  </div>
                </li>
              </ul>
            </Card>
          </div>

        </div>
      </Section>

      {/* 4-Step Infographic */}
      <Section bg="seafoam" title="Admissions Process Lifecycle" subtitle="Step-by-Step Guide" className="border-t border-gold/10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {steps.map((st, idx) => (
            <Card key={idx} variant="standard" className="bg-pearl text-center relative pt-14 pb-8">
              <div className="absolute top-[-24px] left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-gold text-pearl font-display font-bold text-base flex items-center justify-center border-2 border-pearl shadow-md">
                {st.num}
              </div>
              <h3 className="font-display font-bold text-dark text-lg md:text-xl mb-3">{st.title}</h3>
              <p className="text-sm md:text-base text-mid leading-relaxed font-normal">{st.desc}</p>
            </Card>
          ))}
        </div>
      </Section>

      {/* Tabs eligibility & Dates */}
      <Section bg="ivory" title="Eligibility &amp; Schedule Dates" subtitle="Admission Parameters" className="border-t border-gold/10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-6xl mx-auto items-start">
          
          {/* Left: Eligibility tabs */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex flex-wrap items-center gap-2 border-b border-lavender pb-3">
              {[
                { id: "nursery", label: "Nursery / KG" },
                { id: "primary", label: "Primary Std I-IV" },
                { id: "secondary", label: "Secondary Std V-X" },
                { id: "junior", label: "Junior College" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`font-sans font-bold text-xs md:text-sm tracking-wider uppercase px-4 py-2 rounded-sm border transition-smooth ${
                    activeTab === tab.id
                      ? "bg-gold text-pearl border-gold shadow-md"
                      : "bg-pearl text-mid border-lavender/50 hover:bg-lavender/40"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <Card variant="standard" className="bg-pearl/80 p-6 border-t-2 border-gold">
              <h4 className="font-display font-semibold text-dark text-lg md:text-xl mb-2">Age Requirements</h4>
              <p className="text-sm md:text-base text-mid leading-relaxed mb-6 bg-lavender/25 p-3 rounded border border-lavender/50">
                {eligibility[activeTab].age}
              </p>

              <h4 className="font-display font-semibold text-dark text-lg md:text-xl mb-3">Required Credentials</h4>
              <ul className="space-y-2 text-sm md:text-base text-mid font-light">
                {eligibility[activeTab].docs.map((doc, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-gold shrink-0" />
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </div>

          {/* Right: Calendar dates list */}
          <div className="lg:col-span-5 space-y-6">
            <h3 className="font-display font-bold text-dark text-xl md:text-2xl mb-4 flex items-center gap-2">
              <Calendar className="text-gold" size={20} />
              <span>Important Dates</span>
            </h3>
            
            <div className="space-y-4">
              {dates.map((dt, idx) => (
                <Card key={idx} variant="ivory" className="p-4 flex gap-4 items-start bg-pearl/60">
                  <div className="bg-lavender py-2.5 px-4 rounded text-center shrink-0 border border-gold/20">
                    <span className="font-display font-bold text-gold text-base md:text-lg block">
                      {dt.date.split(" ")[0]}
                    </span>
                    <span className="text-[10px] md:text-xs uppercase tracking-wider text-dark font-bold font-sans block">
                      {dt.date.split(" ")[1]}
                    </span>
                  </div>
                  <div>
                    <h4 className="font-display font-semibold text-dark text-base md:text-lg leading-snug">
                      {dt.event}
                    </h4>
                    <p className="text-xs md:text-sm text-mid leading-relaxed mt-0.5">
                      {dt.desc}
                    </p>
                  </div>
                </Card>
              ))}
            </div>
          </div>

        </div>
      </Section>

      {/* Enquiry Form section */}
      <Section bg="pearl" title="Admissions Enquiry Form" subtitle="Contact Registry" className="border-t border-gold/10">
        <div className="max-w-2xl mx-auto">
          {isSubmitted ? (
            <Card variant="feature" className="p-8 bg-mint border-l-4 border-gold text-center animate-[scale-up_300ms_ease-out]">
              <CheckCircle2 className="w-12 h-12 text-gold mx-auto mb-4" />
              <h3 className="font-display font-bold text-dark text-2xl mb-2">Enquiry Submitted</h3>
              <p className="text-sm text-mid leading-relaxed mb-6">
                Thank you! Your admissions enquiry has been successfully registered. We will send a tracking response to your registered email address soon.
              </p>
              <Button onClick={() => setIsSubmitted(false)} variant="secondary">
                Submit Another Enquiry
              </Button>
            </Card>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 bg-pearl rounded-md p-8 border border-lavender/50 shadow-card">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Parent Name */}
                <div className="relative">
                  <label className="text-[10px] uppercase font-sans tracking-wider font-bold text-dark block mb-2">Parent / Guardian Name *</label>
                  <div className="relative">
                    <input
                      type="text"
                      {...register("parentName")}
                      className={`w-full bg-pearl border rounded-sm py-2.5 pl-10 pr-4 text-xs font-sans text-dark focus:border-gold focus:outline-none transition-colors ${errors.parentName ? "border-red-500" : "border-gold/30"}`}
                      placeholder="Full Name"
                    />
                    <User size={14} className="absolute left-3.5 top-3.5 text-gold" />
                  </div>
                  {errors.parentName && <p className="text-red-500 text-[10px] font-sans mt-1">{errors.parentName.message}</p>}
                </div>

                {/* Child Name */}
                <div>
                  <label className="text-[10px] uppercase font-sans tracking-wider font-bold text-dark block mb-2">Child Name *</label>
                  <div className="relative">
                    <input
                      type="text"
                      {...register("childName")}
                      className={`w-full bg-pearl border rounded-sm py-2.5 pl-10 pr-4 text-xs font-sans text-dark focus:border-gold focus:outline-none transition-colors ${errors.childName ? "border-red-500" : "border-gold/30"}`}
                      placeholder="Full Name of Child"
                    />
                    <User size={14} className="absolute left-3.5 top-3.5 text-gold" />
                  </div>
                  {errors.childName && <p className="text-red-500 text-[10px] font-sans mt-1">{errors.childName.message}</p>}
                </div>

              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Grade applying for */}
                <div>
                  <label className="text-[10px] uppercase font-sans tracking-wider font-bold text-dark block mb-2">Grade Applying For *</label>
                  <div className="relative">
                    <select
                      {...register("grade")}
                      className={`w-full bg-pearl border rounded-sm py-2.5 pl-10 pr-4 text-xs font-sans text-dark focus:border-gold focus:outline-none transition-colors ${errors.grade ? "border-red-500" : "border-gold/30"}`}
                    >
                      <option value="">Select a Grade...</option>
                      <option value="nursery">Nursery / Playgroup</option>
                      <option value="kg">Kindergarten (Jr. / Sr. KG)</option>
                      <option value="primary">Primary (Std I - IV)</option>
                      <option value="secondary">Secondary (Std V - X)</option>
                      <option value="junior">Junior College (HSC Science / Commerce)</option>
                    </select>
                    <FileText size={14} className="absolute left-3.5 top-3.5 text-gold" />
                  </div>
                  {errors.grade && <p className="text-red-500 text-[10px] font-sans mt-1">{errors.grade.message}</p>}
                </div>

                {/* Mobile */}
                <div>
                  <label className="text-[10px] uppercase font-sans tracking-wider font-bold text-dark block mb-2">Mobile Number *</label>
                  <div className="relative">
                    <input
                      type="text"
                      {...register("mobile")}
                      className={`w-full bg-pearl border rounded-sm py-2.5 pl-10 pr-4 text-xs font-sans text-dark focus:border-gold focus:outline-none transition-colors ${errors.mobile ? "border-red-500" : "border-gold/30"}`}
                      placeholder="Mobile Number"
                    />
                    <Phone size={14} className="absolute left-3.5 top-3.5 text-gold" />
                  </div>
                  {errors.mobile && <p className="text-red-500 text-[10px] font-sans mt-1">{errors.mobile.message}</p>}
                </div>

              </div>

              {/* Email */}
              <div>
                <label className="text-[10px] uppercase font-sans tracking-wider font-bold text-dark block mb-2">Email Address *</label>
                <div className="relative">
                  <input
                    type="email"
                    {...register("email")}
                    className={`w-full bg-pearl border rounded-sm py-2.5 pl-10 pr-4 text-xs font-sans text-dark focus:border-gold focus:outline-none transition-colors ${errors.email ? "border-red-500" : "border-gold/30"}`}
                    placeholder="Email Address"
                  />
                  <Mail size={14} className="absolute left-3.5 top-3.5 text-gold" />
                </div>
                {errors.email && <p className="text-red-500 text-[10px] font-sans mt-1">{errors.email.message}</p>}
              </div>

              {/* Message */}
              <div>
                <label className="text-[10px] uppercase font-sans tracking-wider font-bold text-dark block mb-2">Additional Notes / Message</label>
                <textarea
                  {...register("message")}
                  rows={4}
                  className="w-full bg-pearl border border-gold/30 rounded-sm py-2.5 px-4 text-xs font-sans text-dark focus:border-gold focus:outline-none transition-colors"
                  placeholder="Tell us about your child's past academic achievements, interests, or any questions..."
                />
              </div>

              <Button type="submit" variant="primary" className="w-full text-center">
                Submit Admissions Enquiry
              </Button>
            </form>
          )}
        </div>
      </Section>
    </div>
  );
}
