"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, GitBranch } from "lucide-react";
import { useParams } from "next/navigation";
import { usePortfolioContent } from "@/lib/portfolio-store";

export default function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { projects } = usePortfolioContent();
  const project = projects.find((entry) => entry.slug === slug);

  if (!project) {
    return (
      <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8 text-zinc-400 backdrop-blur-xl">
        Project not found.
      </div>
    );
  }

  return (
    <div className="space-y-8 py-8 sm:py-12">
      <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 backdrop-blur-xl">
        <div className="relative h-80 overflow-hidden">
          <Image src={project.image} alt={project.title} fill className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
        </div>
        <div className="p-8 sm:p-10">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Project details</p>
              <h1 className="mt-2 text-3xl font-semibold text-white">{project.title}</h1>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href={project.githubUrl} className="inline-flex items-center gap-2 rounded-full border border-white/10 px-5 py-3 text-sm font-medium text-zinc-200 transition hover:border-cyan-400 hover:text-white">
                <GitBranch size={16} /> GitHub
              </a>
              <a href={project.liveUrl} className="inline-flex items-center gap-2 rounded-full bg-cyan-500 px-5 py-3 text-sm font-medium text-slate-950 transition hover:bg-cyan-400">
                Live demo <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-zinc-400">{project.description}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span key={tech} className="rounded-full border border-white/10 px-3 py-1 text-sm text-zinc-300">{tech}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
          <h2 className="text-2xl font-semibold text-white">Gallery</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {project.gallery.map((image) => (
              <div key={image} className="relative h-40 overflow-hidden rounded-[1.2rem] border border-white/10">
                <Image src={image} alt={`${project.title} gallery`} fill className="object-cover" />
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
          <h2 className="text-2xl font-semibold text-white">Future updates</h2>
          <ul className="mt-6 space-y-3 text-lg leading-8 text-zinc-400">
            {project.futureUpdates.map((item) => (
              <li key={item} className="rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3">{item}</li>
            ))}
          </ul>
          <div className="mt-8">
            <Link href="/projects" className="text-sm font-medium text-cyan-300 transition hover:text-cyan-200">
              ← Back to all projects
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
