"use client";

import Link from "next/link";
import { ArrowRight, GitBranch, Link2, Mail, Sparkles } from "lucide-react";
import { AnimatedHeroCard } from "@/components/animated-hero-card";
import { AnimatedSection } from "@/components/animated-section";
import { SectionHeading } from "@/components/section-heading";
import { usePortfolioContent } from "@/lib/portfolio-store";

export default function Home() {
  const { experience, projects, siteConfig, skills } = usePortfolioContent();
  const highlightSkills = skills.slice(0, 3);
  return (
    <div className="mx-auto w-full max-w-6xl space-y-6 py-3 sm:space-y-8 sm:py-6 lg:space-y-10 lg:py-8">
      <AnimatedSection>
        <section className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-[0_0_0_1px_rgba(255,255,255,0.03)] backdrop-blur-xl sm:rounded-[2.5rem] sm:p-8 lg:p-10 xl:p-14">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle,_rgba(34,211,238,0.2),_transparent_35%)]" />
          <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(280px,0.95fr)] lg:gap-10 xl:gap-12">
            <div className="mx-auto w-full max-w-2xl lg:mx-0">
              <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-500/10 px-3 py-2 text-sm text-cyan-200">
                <Sparkles size={16} /> Available for internships, collaboration, and research
              </div>
              <h1 className="mt-6 text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
                {siteConfig.name}
              </h1>
              <p className="mt-4 text-lg font-medium text-cyan-300 sm:text-xl">{siteConfig.title}</p>
              <p className="mt-5 max-w-2xl text-base leading-8 text-zinc-400 sm:text-lg">{siteConfig.tagline}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/projects" className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-cyan-500 px-5 py-3 text-sm font-medium text-slate-950 transition hover:bg-cyan-400 sm:w-auto">
                  Explore projects <ArrowRight size={16} />
                </Link>
                <Link href="/contact" className="flex w-full items-center justify-center rounded-full border border-white/10 px-5 py-3 text-sm font-medium text-zinc-200 transition hover:border-cyan-400 hover:text-white sm:w-auto">
                  Start a conversation
                </Link>
              </div>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:justify-start">
                {siteConfig.socialLinks.map((link) => (
                  <a key={link.label} href={link.href} className="rounded-full border border-white/10 p-3 text-zinc-300 transition hover:border-cyan-400 hover:text-white">
                    {link.label === "GitHub" ? <GitBranch size={18} /> : link.label === "LinkedIn" ? <Link2 size={18} /> : <Mail size={18} />}
                  </a>
                ))}
              </div>
            </div>
            <div className="relative w-full">
              <AnimatedHeroCard />
            </div>
          </div>
        </section>
      </AnimatedSection>

      <AnimatedSection delay={0.08}>
        <section className="grid gap-6 xl:grid-cols-[0.8fr_1.2fr]">
          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur-xl sm:p-8">
            <SectionHeading eyebrow="About" title="Bridging precision engineering and elegant software." />
            <p className="mt-5 text-base leading-8 text-zinc-400 sm:text-lg">
              I’m building a career at the intersection of embedded electronics, advanced systems, and polished digital experiences.
            </p>
            <Link href="/about" className="mt-6 inline-flex text-sm font-medium text-cyan-300 transition hover:text-cyan-200">
              Learn more about me →
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {highlightSkills.map((group) => (
              <div key={group.category} className="h-full rounded-[1.75rem] border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
                <h3 className="text-xl font-semibold text-white">{group.category}</h3>
                <p className="mt-3 text-sm leading-7 text-zinc-400">{group.items.join(" • ")}</p>
              </div>
            ))}
          </div>
        </section>
      </AnimatedSection>

      <AnimatedSection delay={0.12}>
        <section className="rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur-xl sm:p-8 lg:p-10">
          <SectionHeading eyebrow="Experience" title="Recent roles and research impact." />
          <div className="mt-8 grid gap-6 xl:grid-cols-2">
            {experience.map((item) => (
              <div key={item.role} className="rounded-[1.5rem] border border-white/10 bg-slate-950/60 p-6">
                <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">{item.company}</p>
                <h3 className="mt-3 text-xl font-semibold text-white">{item.role}</h3>
                <p className="mt-3 text-sm leading-7 text-zinc-400">{item.description}</p>
              </div>
            ))}
          </div>
        </section>
      </AnimatedSection>

      <AnimatedSection delay={0.16}>
        <section className="rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur-xl sm:p-8 lg:p-10">
          <SectionHeading eyebrow="Featured work" title="Projects designed to solve real-world problems with clarity." />
          <div className="mt-8 grid gap-6 xl:grid-cols-2">
            {projects.map((project) => (
              <div key={project.slug} className="rounded-[1.6rem] border border-white/10 bg-slate-950/60 p-6">
                <h3 className="text-xl font-semibold text-white">{project.title}</h3>
                <p className="mt-3 text-sm leading-7 text-zinc-400">{project.summary}</p>
                <Link href={`/projects/${project.slug}`} className="mt-6 inline-flex text-sm font-medium text-cyan-300 transition hover:text-cyan-200">
                  View details →
                </Link>
              </div>
            ))}
          </div>
        </section>
      </AnimatedSection>
    </div>
  );
}
