"use client";

import React from "react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Music, Award, HelpCircle } from "lucide-react";

export default function AnthemPage() {
  const breadcrumbs = [{ label: "About Us" }, { label: "School Anthem" }];

  return (
    <div className="flex flex-col min-h-screen">
      <PageHeader title="School Anthem &amp; Hymns" breadcrumbs={breadcrumbs} />

      {/* Intro section */}
      <Section bg="pearl" className="text-center pb-6">
        <div className="max-w-3xl mx-auto">
          <Music className="w-12 h-12 text-gold mx-auto mb-6" />
          <h2 className="text-2xl md:text-3xl font-display font-semibold text-dark mb-4">
            Voice of School Pride &amp; Spirituality
          </h2>
          <p className="text-xs md:text-sm text-mid leading-relaxed">
            Our school anthem and the March of St. Ignatius are sung during assemblies, sports meets, and official academic functions. They unite our student cabinet, classes, and global alumni network under the ideals of Jesuit value systems.
          </p>
          <div className="w-16 h-[2px] bg-gold mx-auto mt-6" />
        </div>
      </Section>

      {/* Anthem & March Grid Layout */}
      <Section bg="seafoam" className="border-t border-gold/10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto items-stretch">
          
          {/* School Anthem Card */}
          <Card variant="standard" className="flex flex-col p-8 bg-pearl/90 border-t-4 border-gold shadow-hover h-full">
            <span className="font-sans text-[10px] text-gold uppercase tracking-widest font-bold block mb-1">
              Official Anthem
            </span>
            <h3 className="font-display font-bold text-dark text-2xl mb-6">
              Holy Family School Anthem
            </h3>
            
            <div className="font-serif italic text-dark text-sm md:text-base leading-loose space-y-6 text-center bg-ivory/40 p-6 rounded border border-lavender/50 flex-grow">
              <p>
                Holy Family, school we love,<br />
                Guided by the light above,<br />
                Loyalty Through Service true,<br />
                In all we say, in all we do.
              </p>
              <p>
                Chorus:<br />
                Sing aloud, our voices raise,<br />
                Sing to Holy Family's praise,<br />
                Fostering learning, bright and clear,<br />
                Values that we hold so dear.
              </p>
              <p>
                Academic heights we gain,<br />
                Character we shall maintain,<br />
                Serving nation, helping all,<br />
                Answering our country's call.
              </p>
            </div>
            
            <div className="mt-6 flex items-center justify-center gap-1.5 text-xs font-sans text-gold">
              <Award size={14} />
              <span>Sung at every Monday Assembly</span>
            </div>
          </Card>

          {/* March of St. Ignatius Card */}
          <Card variant="standard" className="flex flex-col p-8 bg-pearl/90 border-t-4 border-gold shadow-hover h-full">
            <span className="font-sans text-[10px] text-gold uppercase tracking-widest font-bold block mb-1">
              Jesuit Hymn
            </span>
            <h3 className="font-display font-bold text-dark text-2xl mb-6">
              March of St. Ignatius
            </h3>
            
            <div className="font-serif italic text-dark text-sm md:text-base leading-loose space-y-6 text-center bg-ivory/40 p-6 rounded border border-lavender/50 flex-grow">
              <p>
                Noble Knight, leader in the fight,<br />
                Bringing Ignatian torch and light,<br />
                Shield of faith, sword of moral grace,<br />
                Serving the needy, in every place.
              </p>
              <p>
                Chorus:<br />
                Ignatius, march along, march along,<br />
                Join the global Jesuit song,<br />
                For the greater glory of His name,<br />
                Hearts of service, set aflame.
              </p>
              <p>
                Loyal to the ideals we represent,<br />
                Grounded in values, heaven-sent,<br />
                Molding character, step by step,<br />
                Secrets of truth, forever kept.
              </p>
            </div>
            
            <div className="mt-6 flex items-center justify-center gap-1.5 text-xs font-sans text-gold">
              <Award size={14} />
              <span>Sung on Feast Day (July 31st)</span>
            </div>
          </Card>

        </div>
      </Section>
    </div>
  );
}
