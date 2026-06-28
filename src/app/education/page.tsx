"use client";

import { AnimatedSection } from "@/components/animated-section";
import { SectionHeading } from "@/components/section-heading";
import { usePortfolioContent } from "@/lib/portfolio-store";

export default function EducationPage() {
  const { education, siteConfig } = usePortfolioContent();

  return (
    <div className="space-y-8 py-8 sm:py-12">
      <AnimatedSection>
        <SectionHeading eyebrow="Education" title="A strong academic foundation for ambitious systems work." />
      </AnimatedSection>

      <div className="space-y-6">
        {education.map((item, index) => (
          <AnimatedSection key={item.school} delay={index * 0.06}>
            <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">{item.degree}</p>
                  <h3 className="mt-2 text-2xl font-semibold text-white">{item.school}</h3>
                </div>
                <span className="rounded-full border border-cyan-400/20 bg-cyan-500/10 px-3 py-1 text-sm text-cyan-200">{item.period}</span>
              </div>
              <p className="mt-5 max-w-3xl text-lg leading-8 text-zinc-400">{item.description}</p>
            </div>
          </AnimatedSection>
        ))}
      </div>
    </div>
  );
}
