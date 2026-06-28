"use client";

import { AnimatedSection } from "@/components/animated-section";
import { SectionHeading } from "@/components/section-heading";
import { usePortfolioContent } from "@/lib/portfolio-store";

export default function SkillsPage() {
  const { skills, siteConfig } = usePortfolioContent();

  return (
    <div className="space-y-8 py-8 sm:py-12">
      <AnimatedSection>
        <SectionHeading
          eyebrow="Skills"
          title="A multidisciplinary toolkit shaped by engineering rigor and product design." 
          description="The work blends hardware intuition, software execution, and creative problem solving across modern technical disciplines."
          align="center"
        />
      </AnimatedSection>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {skills.map((group, index) => (
          <AnimatedSection key={group.category} delay={index * 0.05}>
            <div className="rounded-[1.75rem] border border-white/10 bg-white/5 p-6 shadow-[0_0_0_1px_rgba(255,255,255,0.03)] backdrop-blur-xl">
              <h3 className="text-xl font-semibold text-white">{group.category}</h3>
              <div className="mt-5 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span key={item} className="rounded-full border border-cyan-400/20 bg-cyan-500/10 px-3 py-2 text-sm text-cyan-200">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </AnimatedSection>
        ))}
      </div>
    </div>
  );
}
