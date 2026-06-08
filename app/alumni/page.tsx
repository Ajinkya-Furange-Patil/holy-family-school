"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Award, Compass, Users, CheckCircle2, Star } from "lucide-react";

const schema = z.object({
  fullName: z.string().min(2, "Full name must be at least 2 characters"),
  passingYear: z.string().regex(/^(19\d\d|20[0-2]\d|2030)$/, "Please enter a valid year of passing (1944-2030)"),
  stream: z.string().min(1, "Please select a stream"),
  profession: z.string().min(2, "Profession must be at least 2 characters"),
  city: z.string().min(2, "City must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  mobile: z.string().regex(/^[6-9]\d{9}$/, "Please enter a valid 10-digit mobile number"),
});

type FormData = z.infer<typeof schema>;

export default function AlumniPage() {
  const breadcrumbs = [{ label: "Alumni Association" }];
  const [isRegistered, setIsRegistered] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = (data: FormData) => {
    console.log("Alumni Registration Data:", data);
    setIsRegistered(true);
    reset();
  };

  return (
    <div className="flex flex-col min-h-screen">
      <PageHeader title="Alumni Network &amp; Association" breadcrumbs={breadcrumbs} />

      {/* Heritage Context section */}
      <Section bg="pearl" className="pb-8">
        <div className="max-w-3xl mx-auto text-center">
          <Award className="w-12 h-12 text-gold mx-auto mb-6 opacity-85" />
          <h2 className="text-2xl md:text-3xl font-display font-semibold text-dark mb-4">
            Reconnecting Generations of Students
          </h2>
          <p className="text-sm md:text-base text-mid leading-relaxed mb-6">
            Our ex-students association was formally revived in 1998, establishing an active network across countries. By registering, you gain access to regional alumni reunions, student mentorship drives, and updates regarding our campus expansion programs.
          </p>
          <div className="w-16 h-[2px] bg-gold mx-auto" />
        </div>
      </Section>

      {/* 2-Column Register & Info Layout */}
      <Section bg="seafoam" className="border-t border-gold/10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-6xl mx-auto items-start">
          
          {/* Left: Registration Form */}
          <div className="lg:col-span-7">
            {isRegistered ? (
              <Card variant="feature" className="p-8 bg-mint border-l-4 border-gold text-center animate-[scale-up_300ms_ease-out]">
                <CheckCircle2 className="w-12 h-12 text-gold mx-auto mb-4" />
                <h3 className="font-display font-bold text-dark text-2xl mb-2">Registration Complete</h3>
                <p className="text-sm text-mid leading-relaxed mb-6">
                  Welcome to the Holy Family Alumni Union! Your registration has been received. We will send updates to your registered email address.
                </p>
                <Button onClick={() => setIsRegistered(false)} variant="secondary">
                  Register Another Member
                </Button>
              </Card>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 bg-pearl rounded-md p-8 border border-lavender/50 shadow-card">
                <h3 className="font-display font-bold text-dark text-xl mb-4">
                  Alumni Registration Form
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Name */}
                  <div>
                    <label className="text-[10px] uppercase font-sans tracking-wider font-bold text-dark block mb-2">Full Name *</label>
                    <input
                      type="text"
                      {...register("fullName")}
                      className={`w-full bg-pearl border rounded-sm py-2.5 px-4 text-xs font-sans text-dark focus:border-gold focus:outline-none transition-colors ${errors.fullName ? "border-red-500" : "border-gold/30"}`}
                      placeholder="Full Name"
                    />
                    {errors.fullName && <p className="text-red-500 text-[10px] font-sans mt-1">{errors.fullName.message}</p>}
                  </div>

                  {/* Passing Year */}
                  <div>
                    <label className="text-[10px] uppercase font-sans tracking-wider font-bold text-dark block mb-2">Year of Passing *</label>
                    <input
                      type="text"
                      {...register("passingYear")}
                      className={`w-full bg-pearl border rounded-sm py-2.5 px-4 text-xs font-sans text-dark focus:border-gold focus:outline-none transition-colors ${errors.passingYear ? "border-red-500" : "border-gold/30"}`}
                      placeholder="Year of Passing"
                    />
                    {errors.passingYear && <p className="text-red-500 text-[10px] font-sans mt-1">{errors.passingYear.message}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Stream */}
                  <div>
                    <label className="text-[10px] uppercase font-sans tracking-wider font-bold text-dark block mb-2">Instruction Stream *</label>
                    <select
                      {...register("stream")}
                      className={`w-full bg-pearl border rounded-sm py-2.5 px-4 text-xs font-sans text-dark focus:border-gold focus:outline-none transition-colors ${errors.stream ? "border-red-500" : "border-gold/30"}`}
                    >
                      <option value="">Select Stream...</option>
                      <option value="english">English Medium (SSC)</option>
                      <option value="semi-english">Semi-English Medium (SSC)</option>
                      <option value="marathi">Marathi Medium (SSC)</option>
                      <option value="jc-science">Junior College Science (HSC)</option>
                      <option value="jc-commerce">Junior College Commerce (HSC)</option>
                    </select>
                    {errors.stream && <p className="text-red-500 text-[10px] font-sans mt-1">{errors.stream.message}</p>}
                  </div>

                  {/* Profession */}
                  <div>
                    <label className="text-[10px] uppercase font-sans tracking-wider font-bold text-dark block mb-2">Current Profession *</label>
                    <input
                      type="text"
                      {...register("profession")}
                      className={`w-full bg-pearl border rounded-sm py-2.5 px-4 text-xs font-sans text-dark focus:border-gold focus:outline-none transition-colors ${errors.profession ? "border-red-500" : "border-gold/30"}`}
                      placeholder="Current Profession"
                    />
                    {errors.profession && <p className="text-red-500 text-[10px] font-sans mt-1">{errors.profession.message}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* City */}
                  <div>
                    <label className="text-[10px] uppercase font-sans tracking-wider font-bold text-dark block mb-2">Current City *</label>
                    <input
                      type="text"
                      {...register("city")}
                      className={`w-full bg-pearl border rounded-sm py-2.5 px-4 text-xs font-sans text-dark focus:border-gold focus:outline-none transition-colors ${errors.city ? "border-red-500" : "border-gold/30"}`}
                      placeholder="Current City"
                    />
                    {errors.city && <p className="text-red-500 text-[10px] font-sans mt-1">{errors.city.message}</p>}
                  </div>

                  {/* Mobile */}
                  <div>
                    <label className="text-[10px] uppercase font-sans tracking-wider font-bold text-dark block mb-2">Mobile Number *</label>
                    <input
                      type="text"
                      {...register("mobile")}
                      className={`w-full bg-pearl border rounded-sm py-2.5 px-4 text-xs font-sans text-dark focus:border-gold focus:outline-none transition-colors ${errors.mobile ? "border-red-500" : "border-gold/30"}`}
                      placeholder="Mobile Number"
                    />
                    {errors.mobile && <p className="text-red-500 text-[10px] font-sans mt-1">{errors.mobile.message}</p>}
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className="text-[10px] uppercase font-sans tracking-wider font-bold text-dark block mb-2">Email Address *</label>
                  <input
                    type="email"
                    {...register("email")}
                    className={`w-full bg-pearl border rounded-sm py-2.5 px-4 text-xs font-sans text-dark focus:border-gold focus:outline-none transition-colors ${errors.email ? "border-red-500" : "border-gold/30"}`}
                    placeholder="Email Address"
                  />
                  {errors.email && <p className="text-red-500 text-[10px] font-sans mt-1">{errors.email.message}</p>}
                </div>

                <Button type="submit" variant="primary" className="w-full text-center">
                  Submit Registration
                </Button>
              </form>
            )}
          </div>

          {/* Right: Info Cards */}
          <div className="lg:col-span-5 space-y-6">
            <Card variant="feature" className="bg-pearl/80 border-l-4 border-gold p-6">
              <h3 className="font-display font-semibold text-dark text-lg md:text-xl mb-2">Mentorship Programs</h3>
              <p className="text-sm md:text-base text-mid leading-relaxed font-light">
                Give back by guiding current SSC and HSC science/commerce aspirants. Participate in career guidance counseling weekends hosted in the amphitheatre.
              </p>
            </Card>

            <Card variant="feature" className="bg-pearl/80 border-l-4 border-gold p-6">
              <h3 className="font-display font-semibold text-dark text-lg md:text-xl mb-2">Historical Report Archives</h3>
              <p className="text-sm md:text-base text-mid leading-relaxed font-light">
                View cataloged class yearbook photographs, sports champion lists, and student council records from 1944 onwards.
              </p>
            </Card>
          </div>

        </div>
      </Section>
    </div>
  );
}
