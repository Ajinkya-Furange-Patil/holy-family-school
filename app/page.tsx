"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  ChevronDown,
  Monitor,
  Tv,
  FlaskConical,
  Waves,
  HeartHandshake,
  BookOpen,
  Presentation,
  Trophy,
  Calendar,
  Sparkles,
  Award,
  Users,
  Clock,
  Compass,
  FileText
} from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { StatCounter } from "@/components/shared/StatCounter";
import { newsItems } from "@/lib/data/news";

export default function Home() {
  const topNews = newsItems.slice(0, 3);

  const stats = [
    { target: 80, suffix: "+", label: "Years of Excellence", desc: "Educating minds since 1944" },
    { target: 3, suffix: " Mediums", label: "Mediums of Instruction", desc: "English, Semi-English & Marathi" },
    { target: 1000, suffix: "+", label: "Enrolled Students", desc: "Nurturing character and growth" },
    { target: 100, suffix: "%", label: "SSC Pass Rate", desc: "Perfect Board outcomes for 2025-26" },
  ];

  const localFacilities = [
    { icon: <Compass className="w-8 h-8 text-gold" />, name: "Amphitheatre", desc: "Cultural open-air arena built for school plays & debates." },
    { icon: <Monitor className="w-8 h-8 text-gold" />, name: "Computer Lab", desc: "Equipped with modern PCs and programming support." },
    { icon: <Tv className="w-8 h-8 text-gold" />, name: "AV Classrooms", desc: "Visual-aid projection setups for modern teaching." },
    { icon: <FlaskConical className="w-8 h-8 text-gold" />, name: "Science Labs", desc: "Comprehensive Physics, Chemistry & Biology apparatus." },
    { icon: <Waves className="w-8 h-8 text-gold" />, name: "Swimming Pool", desc: "A 25-meter training pool with certified instructors." },
    { icon: <HeartHandshake className="w-8 h-8 text-gold" />, name: "Therapy Room", desc: "Dedicated physical and rhythmic therapy resources." },
    { icon: <BookOpen className="w-8 h-8 text-gold" />, name: "Central Library", desc: "Stocked with over 15,000 reference books and journals." },
    { icon: <Presentation className="w-8 h-8 text-gold" />, name: "Smart Boards", desc: "Interactive touch boards in secondary classrooms." },
    { icon: <Trophy className="w-8 h-8 text-gold" />, name: "Playground & Gym", desc: "Stadium layout hosting cricket, football, and running meets." },
  ];

  const marqueeText = "SSC 2025-26 Results: English Medium 100% Pass Rate • Marathi Medium 100% Pass Rate • Semi-English Section 97.29% • HSC Commerce 97.40% Toppers • HSC Science 95.38% Toppers • Congratulations to our Board Exam Achievers! • ";

  return (
    <div className="flex flex-col min-h-screen">
      
      {/* 1. HERO SECTION */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image Container with Ken Burns effect */}
        <div className="absolute inset-0 z-0">
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-[15000ms] ease-out scale-100 animate-[kenburns_20s_infinite_alternate]"
            style={{ 
              backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1920' height='1080' viewBox='0 0 1920 1080'%3E%3Crect width='1920' height='1080' fill='%231A1A2E'/%3E%3Cpath d='M0,540 L1920,540 M960,0 L960,1080' stroke='%238B6F47' stroke-opacity='0.08' stroke-width='4'/%3E%3Ccircle cx='960' cy='540' r='300' fill='none' stroke='%238B6F47' stroke-opacity='0.08' stroke-width='4'/%3E%3Ctext x='960' y='540' font-family='Georgia' font-size='60' fill='%238B6F47' fill-opacity='0.15' text-anchor='middle' dominant-baseline='middle'%3EESTD 1944%3C/text%3E%3C/svg%3E")` 
            }}
          />
          {/* Parallax Overlay Gradient */}
          <div className="absolute inset-0 bg-gradient-to-r from-dark/95 via-dark/70 to-transparent z-10" />
        </div>

        {/* Hero Content */}
        <div className="max-w-7xl mx-auto px-6 w-full relative z-20 text-pearl flex flex-col items-start pt-16">
          <span className="font-sans text-[11px] uppercase tracking-[0.25em] text-gold font-bold mb-4 animate-[fade-in_1s_ease-out]">
            Jesuit Institution • Roman Catholic Diocese of Bombay
          </span>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold leading-tight max-w-3xl mb-6 !text-pearl">
            Shaping Minds.<br />
            <span className="!text-gold">Building Character.</span><br />
            Serving the Nation.
          </h1>
          <p className="font-sans text-sm md:text-lg max-w-2xl mb-10 text-lavender/90 leading-relaxed font-light">
            Providing value-based secondary and higher-secondary education in Andheri East, Mumbai for over 80 years. Grounded in Jesuit heritage and dedication to service.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <Button href="/admissions" variant="primary">
              Explore Admissions
            </Button>
            <Button href="/about/history" variant="ghost">
              Our Heritage
            </Button>
          </div>
        </div>

        {/* Scroll down indicator */}
        <div className="absolute bottom-20 left-1/2 -translate-x-1/2 z-20 text-pearl flex flex-col items-center">
          <span className="text-[10px] uppercase tracking-[0.2em] font-sans opacity-70 mb-2">Scroll to explore</span>
          <ChevronDown className="w-5 h-5 text-gold animate-[chevron_1.5s_infinite]" />
        </div>

        {/* 2. RESULTS MARQUEE */}
        <div className="absolute bottom-0 left-0 bg-dark/60 backdrop-blur-sm border-t border-gold/30 py-3.5 overflow-hidden z-20 select-none w-full flex">
          <div className="flex animate-marquee whitespace-nowrap text-pearl font-sans text-xs md:text-sm uppercase tracking-widest font-semibold shrink-0">
            <span>{marqueeText}</span>
            <span>{marqueeText}</span>
          </div>
          <div className="flex animate-marquee whitespace-nowrap text-pearl font-sans text-xs md:text-sm uppercase tracking-widest font-semibold shrink-0" aria-hidden="true">
            <span>{marqueeText}</span>
            <span>{marqueeText}</span>
          </div>
        </div>
      </section>

      {/* 3. STATS / HERITAGE COUNTER SECTION */}
      <Section bg="mint" className="border-b border-gold/10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, idx) => (
            <Card key={idx} variant="standard" className="text-center flex flex-col items-center justify-center p-8 bg-pearl border-l-4 border-gold shadow-card h-full">
              <StatCounter target={stat.target} suffix={stat.suffix} />
              <h3 className="font-display font-bold text-dark text-lg md:text-xl mb-3 uppercase tracking-wider">{stat.label}</h3>
              <p className="text-sm text-mid/90 font-light leading-relaxed">{stat.desc}</p>
            </Card>
          ))}
        </div>
      </Section>

      {/* 4. VISION STATEMENT BAND */}
      <Section bg="lavender" watermark={true} className="text-center border-b border-gold/10">
        <div className="max-w-4xl mx-auto py-6">
          <Compass className="w-12 h-12 text-gold mx-auto mb-6 opacity-80" />
          <h3 className="font-serif italic text-gold text-lg md:text-xl mb-4">Our Vision &amp; Core Philosophy</h3>
          <p className="font-serif italic text-dark text-xl md:text-3xl leading-relaxed mb-6 font-semibold">
            "FOSTERING LEARNING • ACQUIRING EXPERIENCE • ENRICHED WITH JESUIT VALUES • TO BUILD CHARACTER AND ACADEMIC EXCELLENCE • FOR THE SERVICE OF THE NATION"
          </p>
          <div className="w-16 h-[2px] bg-gold mx-auto mb-6" />
          <p className="font-sans text-xs uppercase tracking-[0.25em] text-gold font-bold">
            The Motto of our school is LOYALTY THROUGH SERVICE
          </p>
        </div>
      </Section>

      {/* 5. FEAST / ANNOUNCEMENT PANEL */}
      <Section bg="ivory" className="border-b border-gold/10">
        <div className="max-w-4xl mx-auto">
          <Card variant="feature" className="p-8 md:p-12 relative overflow-hidden bg-pearl/50 border-2 border-gold/30">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="bg-lavender p-6 rounded-full text-gold shrink-0 border border-gold/20">
                <Sparkles className="w-10 h-10" />
              </div>
              <div>
                <span className="font-sans text-[11px] uppercase tracking-widest text-gold font-bold block mb-1">Upcoming Feast Celebration</span>
                <h3 className="font-display font-bold text-dark text-2xl md:text-3xl mb-3">
                  31st July — Feast of St. Ignatius of Loyola
                </h3>
                <p className="text-sm text-mid leading-relaxed mb-4">
                  Commemorating the life and spiritual legacy of St. Ignatius of Loyola (1491-1556), the visionary founder of the Society of Jesus. Join the school community in prayers, social activities, and inter-house values competition.
                </p>
                <Link href="/about/st-ignatius" className="text-gold hover:text-gold-light text-xs font-sans font-bold uppercase tracking-wider flex items-center gap-1.5 transition-colors">
                  <span>Learn about St. Ignatius</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </Card>
        </div>
      </Section>

      {/* 6. NEWS PREVIEW GRID */}
      <Section bg="pearl" title="Campus News &amp; Highlights" subtitle="Stay Updated" className="border-b border-gold/10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {topNews.map((news) => (
            <Card key={news.id} variant="ivory" className="flex flex-col h-full bg-pearl/40">
              <div className="flex items-center gap-2 mb-4">
                <Calendar size={14} className="text-gold" />
                <span className="font-sans text-xs text-gold uppercase tracking-wider font-semibold">{news.date}</span>
              </div>
              <h3 className="font-display font-bold text-dark text-lg mb-3 leading-snug line-clamp-2">
                {news.title}
              </h3>
              <p className="text-sm text-mid/90 leading-relaxed mb-6 flex-grow line-clamp-3">
                {news.excerpt}
              </p>
              <Link 
                href="/news" 
                className="text-gold hover:text-gold-light text-xs font-sans font-bold uppercase tracking-wider flex items-center gap-1 transition-colors self-start border-b border-transparent hover:border-gold-light"
              >
                <span>Read More</span>
                <ArrowRight size={12} />
              </Link>
            </Card>
          ))}
        </div>
      </Section>

      {/* 7. PRINCIPAL'S WELCOME TEASER */}
      <Section bg="seafoam" className="border-b border-gold/10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left portrait */}
          <div className="lg:col-span-4 flex flex-col items-center">
            <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full border-4 border-gold p-2 shadow-hover">
              <div className="w-full h-full rounded-full bg-lavender flex items-center justify-center overflow-hidden border border-gold/30">
                {/* SVG portrait placeholder styled to match color scheme */}
                <svg className="w-3/5 h-3/5 text-gold/80" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                </svg>
              </div>
              <div className="absolute bottom-2 right-2 bg-dark border border-gold text-gold p-3 rounded-full shadow-card">
                <Award size={20} />
              </div>
            </div>
          </div>

          {/* Right quote content */}
          <div className="lg:col-span-8 flex flex-col items-start">
            <span className="font-sans text-[11px] uppercase tracking-widest text-gold font-bold block mb-1">Welcome Message</span>
            <h3 className="font-display font-bold text-dark text-3xl md:text-4xl mb-6">
              Message from our Principal
            </h3>
            <blockquote className="font-serif italic text-dark text-lg md:text-xl leading-relaxed mb-6 border-l-2 border-gold pl-6 py-2 bg-pearl/30">
              "People of fine character live by their values. May you all excel in life, learning to discover oneself, to lead a value-based life that serves others."
            </blockquote>
            <p className="font-sans text-sm text-mid leading-relaxed mb-8 max-w-2xl">
              As we step into a new academic term, we remain anchored in our motto, 'Loyalty Through Service'. We strive to nurture youngsters into academically sound, socially responsive, and ethically strong citizens. Explore our academic results and curriculum methodologies.
            </p>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
              <div>
                <h4 className="font-display font-semibold text-dark text-base">Fr. Andrew Rodrigues S.J.</h4>
                <p className="text-xs text-gold uppercase tracking-wider font-semibold">Principal, Holy Family High School</p>
              </div>
              <Button href="/about/principals-message" variant="secondary">
                Read Full Message
              </Button>
            </div>
          </div>
        </div>
      </Section>

      {/* 8. FACILITIES ICON STRIP */}
      <Section bg="ivory" title="Modern Infrastructure &amp; Amenities" subtitle="Our Campus" className="border-b border-gold/10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {localFacilities.map((fac, idx) => (
            <Card key={idx} variant="standard" className="p-6 bg-pearl flex items-start gap-4">
              <div className="p-3 bg-lavender rounded border border-gold/20 shrink-0">
                {fac.icon}
              </div>
              <div>
                <h3 className="font-display font-bold text-dark text-base mb-1.5">{fac.name}</h3>
                <p className="text-xs text-mid leading-relaxed">{fac.desc}</p>
              </div>
            </Card>
          ))}
        </div>
        <div className="text-center mt-12">
          <Button href="/facilities" variant="secondary">
            View All Facilities Details
          </Button>
        </div>
      </Section>

      {/* 9. ALUMNI CTA BANNER */}
      <section className="bg-dark text-pearl py-16 px-6 relative overflow-hidden border-t border-gold/20">
        <div className="absolute inset-0 opacity-5 jesuit-watermark pointer-events-none" />
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <Users className="w-12 h-12 text-gold mx-auto mb-6" />
          <h2 className="text-3xl md:text-5xl font-display font-bold text-pearl mb-4">
            Join the Holy Family Alumni Network
          </h2>
          <p className="font-sans text-sm md:text-base text-lavender/80 max-w-2xl mx-auto leading-relaxed mb-8">
            Reconnecting thousands of alumni who walked the hallways of Chakala. Update your contact directory, explore class report catalogs, and support your school heritage.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button href="/alumni" variant="primary">
              Register as Alumni
            </Button>
            <Link href="/about/history" className="text-pearl hover:text-gold text-xs font-sans font-bold uppercase tracking-wider flex items-center gap-1.5 transition-colors">
              <span>Explore timeline history</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
