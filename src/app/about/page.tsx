"use client";

import Link from "next/link";
import { ArrowDownToLine, Sparkles } from "lucide-react";
import { AnimatedSection } from "@/components/animated-section";
import { SectionHeading } from "@/components/section-heading";
import { usePortfolioContent } from "@/lib/portfolio-store";

export default function AboutPage() {
  const { education, experience, siteConfig } = usePortfolioContent();

  return (
    <div className="space-y-10 py-8 sm:py-12">
      <AnimatedSection>
        <section className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-[0_0_0_1px_rgba(255,255,255,0.04)] backdrop-blur-xl sm:p-12">
          <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div>
              <SectionHeading eyebrow="Biography" title="Designing systems that merge precision engineering with thoughtful software." />
              <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-400">
                I am a student of electrical engineering with a deep interest in embedded systems, power electronics, intelligent products, and human-centered design. My work focuses on translating complex technical ideas into reliable, elegant solutions that are useful in the real world.
              </p>
              <p className="mt-4 max-w-2xl text-lg leading-8 text-zinc-400">
                I enjoy building hardware prototypes, analyzing systems, and crafting immersive digital experiences that make technical concepts easier to understand and act on.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={siteConfig.resumeUrl} className="inline-flex items-center gap-2 rounded-full bg-cyan-500 px-5 py-3 text-sm font-medium text-slate-950 transition hover:bg-cyan-400">
                  <ArrowDownToLine size={16} /> Download Resume
                </a>
                <Link href="/contact" className="rounded-full border border-white/10 px-5 py-3 text-sm font-medium text-zinc-200 transition hover:border-cyan-400 hover:text-white">
                  Let&apos;s connect
                </Link>
              </div>
            </div>
            <div className="rounded-[1.5rem] border border-cyan-400/20 bg-gradient-to-br from-cyan-500/10 via-slate-900 to-slate-950 p-6">
              <div className="rounded-[1.25rem] border border-white/10 bg-slate-950/70 p-6">
                <div className="flex items-center gap-3 text-cyan-300">
                  <Sparkles size={18} />
                  <span className="text-sm uppercase tracking-[0.3em]">Focus areas</span>
                </div>
                <ul className="mt-6 space-y-4 text-sm text-zinc-300">
                  <li>• Embedded electronics and low-power design</li>
                  <li>• Smart infrastructure and energy systems</li>
                  <li>• Product design and polished digital interfaces</li>
                  <li>• Applied AI for engineering workflows</li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </AnimatedSection>

      <div className="grid gap-8 lg:grid-cols-2">
        <AnimatedSection delay={0.1}>
          <section className="rounded-[2rem] border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
            <SectionHeading eyebrow="Experience" title="Selected professional experiences" />
            <div className="mt-8 space-y-6">
              {experience.map((item) => (
                <div key={item.role} className="rounded-2xl border border-white/10 bg-slate-950/60 p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-lg font-semibold text-white">{item.role}</h3>
                    <span className="text-sm text-cyan-300">{item.period}</span>
                  </div>
                  <p className="mt-2 text-sm uppercase tracking-[0.25em] text-zinc-500">{item.company}</p>
                  <p className="mt-3 text-sm leading-7 text-zinc-400">{item.description}</p>
                </div>
              ))}
            </div>
          </section>
        </AnimatedSection>

        <AnimatedSection delay={0.15}>
          <section className="rounded-[2rem] border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
            <SectionHeading eyebrow="Education" title="Academic foundation" />
            <div className="mt-8 space-y-6">
              {education.map((item) => (
                <div key={item.school} className="rounded-2xl border border-white/10 bg-slate-950/60 p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-lg font-semibold text-white">{item.school}</h3>
                    <span className="text-sm text-cyan-300">{item.period}</span>
                  </div>
                  <p className="mt-2 text-sm uppercase tracking-[0.25em] text-zinc-500">{item.degree}</p>
                  <p className="mt-3 text-sm leading-7 text-zinc-400">{item.description}</p>
                </div>
              ))}
            </div>
          </section>
        </AnimatedSection>
      </div>
    </div>
  );
}
