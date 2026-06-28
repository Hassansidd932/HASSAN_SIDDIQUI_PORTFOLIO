"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, GitBranch } from "lucide-react";
import { AnimatedSection } from "@/components/animated-section";
import { SectionHeading } from "@/components/section-heading";
import { usePortfolioContent } from "@/lib/portfolio-store";

export default function ProjectsPage() {
  const { projects, siteConfig } = usePortfolioContent();

  return (
    <div className="space-y-8 py-8 sm:py-12">
      <AnimatedSection>
        <SectionHeading
          eyebrow="Projects"
          title="Selected work that blends practical engineering with refined product thinking."
          description="Each project reflects a balance of technical depth, visual clarity, and a strong sense of purpose."
          align="center"
        />
      </AnimatedSection>

      <div className="grid gap-6 xl:grid-cols-2">
        {projects.map((project, index) => (
          <AnimatedSection key={project.slug} delay={index * 0.06}>
            <article className="group overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 backdrop-blur-xl">
              <div className="relative h-60 overflow-hidden">
                <Image src={project.image} alt={project.title} fill className="object-cover transition duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
              </div>
              <div className="p-8">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-2xl font-semibold text-white">{project.title}</h3>
                  <span className="rounded-full border border-cyan-400/20 bg-cyan-500/10 px-3 py-1 text-sm text-cyan-200">Featured</span>
                </div>
                <p className="mt-4 text-lg leading-8 text-zinc-400">{project.summary}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="rounded-full border border-white/10 px-3 py-1 text-sm text-zinc-300">{tech}</span>
                  ))}
                </div>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link href={`/projects/${project.slug}`} className="inline-flex items-center gap-2 rounded-full bg-cyan-500 px-5 py-3 text-sm font-medium text-slate-950 transition hover:bg-cyan-400">
                    View project <ArrowUpRight size={16} />
                  </Link>
                  <a href={project.githubUrl} className="inline-flex items-center gap-2 rounded-full border border-white/10 px-5 py-3 text-sm font-medium text-zinc-200 transition hover:border-cyan-400 hover:text-white">
                    <GitBranch size={16} /> GitHub
                  </a>
                </div>
              </div>
            </article>
          </AnimatedSection>
        ))}
      </div>
    </div>
  );
}
