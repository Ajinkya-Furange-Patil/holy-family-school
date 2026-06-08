"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { MapPin, Phone, Mail, Clock, Send, MessageSquare, CheckCircle2 } from "lucide-react";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  subject: z.string().min(3, "Subject must be at least 3 characters"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactFormData = z.infer<typeof contactSchema>;

export default function ContactPage() {
  const breadcrumbs = [{ label: "Contact Us" }];
  const [formSubmitted, setFormSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = (data: ContactFormData) => {
    console.log("Contact Form Submitted:", data);
    setFormSubmitted(true);
    reset();
  };

  const mapEmbedUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3769.754020967397!2d72.86470037610667!3d19.11848525078508!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c83c2aaaaaab%3A0x6b100bb695123456!2sMahakali%20Caves%20Road%2C%20Chakala%2C%20Andheri%20East%2C%20Mumbai%20400093!5e0!3m2!1sen!2sin!4v1717800000000!5m2!1sen!2sin";

  return (
    <div className="flex flex-col min-h-screen">
      <PageHeader title="Contact Us &amp; Map Location" breadcrumbs={breadcrumbs} />

      {/* Two-Column split background style section */}
      <Section bg="pearl" className="p-0">
        <div className="grid grid-cols-1 lg:grid-cols-12 max-w-full mx-auto items-stretch">
          
          {/* Left Panel: Map Embed on Lavender background (#E1DFEA) */}
          <div className="lg:col-span-6 bg-lavender p-8 md:p-16 flex flex-col justify-center border-r border-gold/10">
            <div className="max-w-xl mx-auto w-full space-y-6">
              <span className="font-sans text-[11px] uppercase tracking-widest text-gold font-bold block mb-1">
                Campus Location
              </span>
              <h3 className="font-display font-bold text-dark text-3xl mb-4">
                Holy Family High School &amp; Junior College
              </h3>
              
              {/* Google Maps Embed iframe */}
              <div className="w-full h-80 rounded-md overflow-hidden border border-gold/30 shadow-card bg-dark">
                <iframe
                  title="Holy Family High School Location Map"
                  src={mapEmbedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

              <div className="flex items-start gap-2.5 text-xs text-mid leading-relaxed">
                <MapPin size={16} className="text-gold shrink-0 mt-0.5" />
                <span>
                  Mahakali Caves Road, Chakala, Andheri (East), Mumbai, Maharashtra 400093.
                </span>
              </div>
            </div>
          </div>

          {/* Right Panel: Cards & Office Hours on pearl white background */}
          <div className="lg:col-span-6 bg-pearl p-8 md:p-16 flex flex-col justify-center">
            <div className="max-w-xl mx-auto w-full space-y-8">
              
              {/* Office Hours */}
              <Card variant="feature" className="bg-ivory border-l-4 border-gold p-6">
                <div className="flex gap-4 items-start">
                  <Clock size={20} className="text-gold shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-display font-semibold text-dark text-lg md:text-xl mb-1">
                      Principal's Office Hours
                    </h4>
                    <p className="text-sm md:text-base text-mid leading-relaxed font-light">
                      Available to meet parents and guardians on all working days:
                      <br />
                      <strong>02:30 PM to 03:30 PM</strong>
                    </p>
                  </div>
                </div>
              </Card>

              {/* Central Emails */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card variant="standard" className="bg-pearl border-t-2 border-gold p-6 flex flex-col justify-between">
                  <div className="mb-4">
                    <Mail size={18} className="text-gold mb-2" />
                    <h5 className="font-display font-bold text-dark text-base md:text-lg">Admissions Desk</h5>
                  </div>
                  <a href="mailto:support@holyfamilyandheri.org" className="text-sm md:text-base text-gold hover:text-gold-light break-all font-semibold">
                    support@holyfamilyandheri.org
                  </a>
                </Card>

                <Card variant="standard" className="bg-pearl border-t-2 border-gold p-6 flex flex-col justify-between">
                  <div className="mb-4">
                    <Mail size={18} className="text-gold mb-2" />
                    <h5 className="font-display font-bold text-dark text-base md:text-lg">Secondary Office</h5>
                  </div>
                  <a href="mailto:loyola2000@rediffmail.com" className="text-sm md:text-base text-gold hover:text-gold-light break-all font-semibold">
                    loyola2000@rediffmail.com
                  </a>
                </Card>
              </div>

              {/* WhatsApp Teacher Instructions */}
              <Card variant="feature" className="bg-seafoam/50 border-l-4 border-gold p-6">
                <div className="flex gap-4 items-start">
                  <MessageSquare size={20} className="text-gold shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-display font-semibold text-dark text-lg md:text-xl mb-1">
                      Class Teacher Communication
                    </h4>
                    <p className="text-sm md:text-base text-mid leading-relaxed font-light">
                      Parents/Students please contact your designated class teacher by <strong>WhatsApp message ONLY</strong>, mentioning your full name and WhatsApp contact number.
                    </p>
                  </div>
                </div>
              </Card>

            </div>
          </div>

        </div>
      </Section>

      {/* Contact Form */}
      <Section bg="seafoam" title="Send a Message" subtitle="Enquiry Form" className="border-t border-gold/10">
        <div className="max-w-2xl mx-auto">
          {formSubmitted ? (
            <Card variant="feature" className="p-8 bg-mint border-l-4 border-gold text-center animate-[scale-up_300ms_ease-out]">
              <CheckCircle2 className="w-12 h-12 text-gold mx-auto mb-4" />
              <h3 className="font-display font-bold text-dark text-2xl mb-2">Message Sent</h3>
              <p className="text-sm text-mid leading-relaxed mb-6">
                Your enquiry message has been successfully registered. We will send a tracking response to your inbox shortly.
              </p>
              <Button onClick={() => setFormSubmitted(false)} variant="secondary">
                Send Another Message
              </Button>
            </Card>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 bg-pearl rounded-md p-8 border border-lavender/50 shadow-card">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Name */}
                <div>
                  <label className="text-[10px] uppercase font-sans tracking-wider font-bold text-dark block mb-2">Your Name *</label>
                  <input
                    type="text"
                    {...register("name")}
                    className={`w-full bg-pearl border rounded-sm py-2.5 px-4 text-xs font-sans text-dark focus:border-gold focus:outline-none transition-colors ${errors.name ? "border-red-500" : "border-gold/30"}`}
                    placeholder="Full Name"
                  />
                  {errors.name && <p className="text-red-500 text-[10px] font-sans mt-1">{errors.name.message}</p>}
                </div>

                {/* Email */}
                <div>
                  <label className="text-[10px] uppercase font-sans tracking-wider font-bold text-dark block mb-2">Your Email *</label>
                  <input
                    type="email"
                    {...register("email")}
                    className={`w-full bg-pearl border rounded-sm py-2.5 px-4 text-xs font-sans text-dark focus:border-gold focus:outline-none transition-colors ${errors.email ? "border-red-500" : "border-gold/30"}`}
                    placeholder="Email Address"
                  />
                  {errors.email && <p className="text-red-500 text-[10px] font-sans mt-1">{errors.email.message}</p>}
                </div>

              </div>

              {/* Subject */}
              <div>
                <label className="text-[10px] uppercase font-sans tracking-wider font-bold text-dark block mb-2">Subject *</label>
                <input
                  type="text"
                  {...register("subject")}
                  className={`w-full bg-pearl border rounded-sm py-2.5 px-4 text-xs font-sans text-dark focus:border-gold focus:outline-none transition-colors ${errors.subject ? "border-red-500" : "border-gold/30"}`}
                  placeholder="e.g. Query regarding primary admissions criteria"
                />
                {errors.subject && <p className="text-red-500 text-[10px] font-sans mt-1">{errors.subject.message}</p>}
              </div>

              {/* Message */}
              <div>
                <label className="text-[10px] uppercase font-sans tracking-wider font-bold text-dark block mb-2">Enquiry Message *</label>
                <textarea
                  {...register("message")}
                  rows={5}
                  className={`w-full bg-pearl border rounded-sm py-2.5 px-4 text-xs font-sans text-dark focus:border-gold focus:outline-none transition-colors ${errors.message ? "border-red-500" : "border-gold/30"}`}
                  placeholder="Write your detailed questions here..."
                />
                {errors.message && <p className="text-red-500 text-[10px] font-sans mt-1">{errors.message.message}</p>}
              </div>

              <Button type="submit" variant="primary" className="w-full text-center flex items-center justify-center gap-2">
                <span>Send Message</span>
                <Send size={14} />
              </Button>
            </form>
          )}
        </div>
      </Section>
    </div>
  );
}
