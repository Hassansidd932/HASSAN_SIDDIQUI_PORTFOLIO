"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Plus, Trash2, PencilLine, ShieldCheck } from "lucide-react";
import { education as initialEducation, experience as initialExperience, projects as initialProjects, skills as initialSkills, siteConfig as initialSiteConfig } from "@/data/portfolio";
import { usePortfolioContent, useSetPortfolioContent, type PortfolioContent } from "@/lib/portfolio-store";

type Project = (typeof initialProjects)[number];
type SkillGroup = (typeof initialSkills)[number];
type ExperienceItem = (typeof initialExperience)[number];
type EducationItem = (typeof initialEducation)[number];

type DashboardState = PortfolioContent;

const ADMIN_USERNAME = "admin";
const ADMIN_PASSWORD = "Portfolio2026!";

const emptyProject = {
  slug: "",
  title: "",
  summary: "",
  description: "",
  technologies: [],
  githubUrl: "",
  liveUrl: "",
  featured: false,
  image: "/project-1.svg",
  gallery: [],
  futureUpdates: [],
};

const emptySkill = { category: "", items: [] as string[] };
const emptyExperience = { role: "", company: "", period: "", description: "" };
const emptyEducation = { school: "", degree: "", period: "", description: "" };

export function DashboardManager() {
  const currentContent = usePortfolioContent();
  const setPortfolioContent = useSetPortfolioContent();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [status, setStatus] = useState("Use your admin credentials to access the workspace.");
  const [state, setState] = useState<DashboardState>(currentContent);

  const [projectForm, setProjectForm] = useState<Project>(emptyProject);
  const [skillForm, setSkillForm] = useState<SkillGroup>(emptySkill);
  const [experienceForm, setExperienceForm] = useState<ExperienceItem>(emptyExperience);
  const [educationForm, setEducationForm] = useState<EducationItem>(emptyEducation);
  const [editingProjectSlug, setEditingProjectSlug] = useState<string | null>(null);

  useEffect(() => {
    setPortfolioContent(state);
  }, [state, setPortfolioContent]);

  const login = (event: React.FormEvent) => {
    event.preventDefault();
    if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
      setIsAuthenticated(true);
      setStatus("Admin access granted.");
    } else {
      setStatus("Invalid credentials. Contact the site owner to enable access.");
    }
  };

  const saveState = (updater: (draft: DashboardState) => DashboardState) => {
    setState((current) => updater(current));
  };

  const saveProject = (event: React.FormEvent) => {
    event.preventDefault();
    const normalized = {
      ...projectForm,
      technologies: projectForm.technologies.filter(Boolean),
      gallery: projectForm.gallery.filter(Boolean),
      futureUpdates: projectForm.futureUpdates.filter(Boolean),
    };

    if (!normalized.title || !normalized.slug) {
      setStatus("Add a project title and slug before saving.");
      return;
    }

    if (editingProjectSlug) {
      saveState((draft) => ({
        ...draft,
        projects: draft.projects.map((project) => (project.slug === editingProjectSlug ? normalized : project)),
      }));
      setStatus(`Updated ${normalized.title}.`);
    } else {
      saveState((draft) => ({ ...draft, projects: [normalized, ...draft.projects] }));
      setStatus(`Added ${normalized.title}.`);
    }

    setProjectForm(emptyProject);
    setEditingProjectSlug(null);
  };

  const editProject = (project: Project) => {
    setProjectForm(project);
    setEditingProjectSlug(project.slug);
  };

  const deleteProject = (slug: string) => {
    saveState((draft) => ({ ...draft, projects: draft.projects.filter((project) => project.slug !== slug) }));
    setStatus("Project removed.");
  };

  const saveSkill = (event: React.FormEvent) => {
    event.preventDefault();
    if (!skillForm.category) {
      setStatus("Add a skill category before saving.");
      return;
    }
    saveState((draft) => ({
      ...draft,
      skills: [
        { ...skillForm, items: skillForm.items.filter(Boolean) },
        ...draft.skills.filter((skill) => skill.category !== skillForm.category),
      ],
    }));
    setSkillForm(emptySkill);
    setStatus(`Saved ${skillForm.category}.`);
  };

  const deleteSkill = (category: string) => {
    saveState((draft) => ({ ...draft, skills: draft.skills.filter((skill) => skill.category !== category) }));
    setStatus("Skill group removed.");
  };

  const saveExperience = (event: React.FormEvent) => {
    event.preventDefault();
    if (!experienceForm.role || !experienceForm.company) {
      setStatus("Add a role and company before saving.");
      return;
    }
    saveState((draft) => ({
      ...draft,
      experience: [experienceForm, ...draft.experience.filter((item) => item.role !== experienceForm.role)],
    }));
    setExperienceForm(emptyExperience);
    setStatus(`Saved ${experienceForm.role}.`);
  };

  const deleteExperience = (role: string) => {
    saveState((draft) => ({ ...draft, experience: draft.experience.filter((item) => item.role !== role) }));
    setStatus("Experience entry removed.");
  };

  const saveEducation = (event: React.FormEvent) => {
    event.preventDefault();
    if (!educationForm.school || !educationForm.degree) {
      setStatus("Add a school and degree before saving.");
      return;
    }
    saveState((draft) => ({
      ...draft,
      education: [educationForm, ...draft.education.filter((item) => item.school !== educationForm.school)],
    }));
    setEducationForm(emptyEducation);
    setStatus(`Saved ${educationForm.school}.`);
  };

  const deleteEducation = (school: string) => {
    saveState((draft) => ({ ...draft, education: draft.education.filter((item) => item.school !== school) }));
    setStatus("Education entry removed.");
  };

  const stats = useMemo(() => ({
    projects: state.projects.length,
    skills: state.skills.length,
    experience: state.experience.length,
    education: state.education.length,
  }), [state]);

  if (!isAuthenticated) {
    return (
      <div className="mx-auto max-w-2xl rounded-[2rem] border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
        <div className="flex items-center gap-3 text-cyan-300">
          <ShieldCheck size={20} />
          <p className="text-sm uppercase tracking-[0.35em]">Protected admin access</p>
        </div>
        <h2 className="mt-4 text-3xl font-semibold text-white">Sign in to manage your portfolio</h2>
        <p className="mt-4 text-lg leading-8 text-zinc-400">Only verified administrators can access this workspace.</p>
        <form onSubmit={login} className="mt-8 space-y-4">
          <input
            type="text"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            placeholder="Admin username"
            className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none focus:border-cyan-400"
          />
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Enter password"
            className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none focus:border-cyan-400"
          />
          <button type="submit" className="rounded-full bg-cyan-500 px-5 py-3 text-sm font-medium text-slate-950 transition hover:bg-cyan-400">
            Unlock dashboard
          </button>
        </form>
        <p className="mt-4 text-sm text-zinc-400">{status}</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="rounded-[2rem] border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Dashboard</p>
            <h2 className="mt-3 text-3xl font-semibold text-white">Portfolio content manager</h2>
            <p className="mt-3 max-w-2xl text-lg leading-8 text-zinc-400">Edit your portfolio content, manage projects, and keep your homepage aligned with your latest work.</p>
          </div>
          <div className="rounded-2xl border border-cyan-400/20 bg-cyan-500/10 px-4 py-3 text-sm text-cyan-200">
            {status}
          </div>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-4">
          {Object.entries(stats).map(([key, value]) => (
            <div key={key} className="rounded-[1.25rem] border border-white/10 bg-slate-950/60 p-4">
              <p className="text-sm uppercase tracking-[0.25em] text-zinc-500">{key}</p>
              <p className="mt-2 text-2xl font-semibold text-white">{value}</p>
            </div>
          ))}
        </div>
      </motion.div>

      <div className="grid gap-8 xl:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-8">
          <section className="rounded-[2rem] border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-2xl font-semibold text-white">Homepage content</h3>
            </div>
            <div className="mt-6 space-y-4">
              <label className="block text-sm text-zinc-300">
                <span className="mb-2 block">Title</span>
                <input value={state.siteConfig.title} onChange={(event) => saveState((draft) => ({ ...draft, siteConfig: { ...draft.siteConfig, title: event.target.value } }))} className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none focus:border-cyan-400" />
              </label>
              <label className="block text-sm text-zinc-300">
                <span className="mb-2 block">Tagline</span>
                <textarea value={state.siteConfig.tagline} onChange={(event) => saveState((draft) => ({ ...draft, siteConfig: { ...draft.siteConfig, tagline: event.target.value } }))} rows={3} className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none focus:border-cyan-400" />
              </label>
            </div>
          </section>

          <section className="rounded-[2rem] border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-2xl font-semibold text-white">Projects</h3>
              <div className="rounded-full border border-cyan-400/20 bg-cyan-500/10 px-3 py-1 text-sm text-cyan-200">{state.projects.length} entries</div>
            </div>
            <form onSubmit={saveProject} className="mt-6 space-y-4">
              <input value={projectForm.title} onChange={(event) => setProjectForm({ ...projectForm, title: event.target.value, slug: event.target.value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "") })} placeholder="Project title" className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none focus:border-cyan-400" />
              <input value={projectForm.slug} onChange={(event) => setProjectForm({ ...projectForm, slug: event.target.value })} placeholder="slug" className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none focus:border-cyan-400" />
              <textarea value={projectForm.summary} onChange={(event) => setProjectForm({ ...projectForm, summary: event.target.value })} rows={3} placeholder="Short summary" className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none focus:border-cyan-400" />
              <textarea value={projectForm.description} onChange={(event) => setProjectForm({ ...projectForm, description: event.target.value })} rows={4} placeholder="Full description" className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none focus:border-cyan-400" />
              <input value={projectForm.technologies.join(", ")} onChange={(event) => setProjectForm({ ...projectForm, technologies: event.target.value.split(",").map((item) => item.trim()) })} placeholder="Technologies (comma separated)" className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none focus:border-cyan-400" />
              <div className="flex gap-3">
                <button type="submit" className="inline-flex items-center gap-2 rounded-full bg-cyan-500 px-5 py-3 text-sm font-medium text-slate-950 transition hover:bg-cyan-400">
                  <Plus size={16} /> {editingProjectSlug ? "Update project" : "Add project"}
                </button>
                {editingProjectSlug ? <button type="button" onClick={() => { setProjectForm(emptyProject); setEditingProjectSlug(null); }} className="rounded-full border border-white/10 px-5 py-3 text-sm font-medium text-zinc-200">Cancel</button> : null}
              </div>
            </form>
            <div className="mt-6 space-y-3">
              {state.projects.map((project) => (
                <div key={project.slug} className="rounded-[1.25rem] border border-white/10 bg-slate-950/60 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-lg font-semibold text-white">{project.title}</p>
                      <p className="mt-2 text-sm leading-7 text-zinc-400">{project.summary}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button onClick={() => editProject(project)} className="rounded-full border border-white/10 p-2 text-zinc-300 transition hover:border-cyan-400 hover:text-white"><PencilLine size={16} /></button>
                      <button onClick={() => deleteProject(project.slug)} className="rounded-full border border-white/10 p-2 text-zinc-300 transition hover:border-rose-400 hover:text-white"><Trash2 size={16} /></button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="space-y-8">
          <section className="rounded-[2rem] border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-2xl font-semibold text-white">Skills</h3>
            </div>
            <form onSubmit={saveSkill} className="mt-6 space-y-4">
              <input value={skillForm.category} onChange={(event) => setSkillForm({ ...skillForm, category: event.target.value })} placeholder="Category" className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none focus:border-cyan-400" />
              <input value={skillForm.items.join(", ")} onChange={(event) => setSkillForm({ ...skillForm, items: event.target.value.split(",").map((item) => item.trim()) })} placeholder="Skills (comma separated)" className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none focus:border-cyan-400" />
              <button type="submit" className="rounded-full bg-cyan-500 px-5 py-3 text-sm font-medium text-slate-950 transition hover:bg-cyan-400">Save skill group</button>
            </form>
            <div className="mt-6 space-y-3">
              {state.skills.map((skill) => (
                <div key={skill.category} className="rounded-[1.25rem] border border-white/10 bg-slate-950/60 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-lg font-semibold text-white">{skill.category}</p>
                      <p className="mt-2 text-sm leading-7 text-zinc-400">{skill.items.join(" • ")}</p>
                    </div>
                    <button onClick={() => deleteSkill(skill.category)} className="rounded-full border border-white/10 p-2 text-zinc-300 transition hover:border-rose-400 hover:text-white"><Trash2 size={16} /></button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-[2rem] border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
            <h3 className="text-2xl font-semibold text-white">Experience</h3>
            <form onSubmit={saveExperience} className="mt-6 space-y-4">
              <input value={experienceForm.role} onChange={(event) => setExperienceForm({ ...experienceForm, role: event.target.value })} placeholder="Role" className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none focus:border-cyan-400" />
              <input value={experienceForm.company} onChange={(event) => setExperienceForm({ ...experienceForm, company: event.target.value })} placeholder="Company" className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none focus:border-cyan-400" />
              <input value={experienceForm.period} onChange={(event) => setExperienceForm({ ...experienceForm, period: event.target.value })} placeholder="Period" className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none focus:border-cyan-400" />
              <textarea value={experienceForm.description} onChange={(event) => setExperienceForm({ ...experienceForm, description: event.target.value })} rows={3} placeholder="Description" className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none focus:border-cyan-400" />
              <button type="submit" className="rounded-full bg-cyan-500 px-5 py-3 text-sm font-medium text-slate-950 transition hover:bg-cyan-400">Save experience</button>
            </form>
            <div className="mt-6 space-y-3">
              {state.experience.map((item) => (
                <div key={item.role} className="rounded-[1.25rem] border border-white/10 bg-slate-950/60 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-lg font-semibold text-white">{item.role}</p>
                      <p className="mt-2 text-sm uppercase tracking-[0.25em] text-zinc-500">{item.company}</p>
                      <p className="mt-2 text-sm leading-7 text-zinc-400">{item.description}</p>
                    </div>
                    <button onClick={() => deleteExperience(item.role)} className="rounded-full border border-white/10 p-2 text-zinc-300 transition hover:border-rose-400 hover:text-white"><Trash2 size={16} /></button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-[2rem] border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
            <h3 className="text-2xl font-semibold text-white">Education</h3>
            <form onSubmit={saveEducation} className="mt-6 space-y-4">
              <input value={educationForm.school} onChange={(event) => setEducationForm({ ...educationForm, school: event.target.value })} placeholder="School" className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none focus:border-cyan-400" />
              <input value={educationForm.degree} onChange={(event) => setEducationForm({ ...educationForm, degree: event.target.value })} placeholder="Degree" className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none focus:border-cyan-400" />
              <input value={educationForm.period} onChange={(event) => setEducationForm({ ...educationForm, period: event.target.value })} placeholder="Period" className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none focus:border-cyan-400" />
              <textarea value={educationForm.description} onChange={(event) => setEducationForm({ ...educationForm, description: event.target.value })} rows={3} placeholder="Description" className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none focus:border-cyan-400" />
              <button type="submit" className="rounded-full bg-cyan-500 px-5 py-3 text-sm font-medium text-slate-950 transition hover:bg-cyan-400">Save education</button>
            </form>
            <div className="mt-6 space-y-3">
              {state.education.map((item) => (
                <div key={item.school} className="rounded-[1.25rem] border border-white/10 bg-slate-950/60 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-lg font-semibold text-white">{item.school}</p>
                      <p className="mt-2 text-sm uppercase tracking-[0.25em] text-zinc-500">{item.degree}</p>
                      <p className="mt-2 text-sm leading-7 text-zinc-400">{item.description}</p>
                    </div>
                    <button onClick={() => deleteEducation(item.school)} className="rounded-full border border-white/10 p-2 text-zinc-300 transition hover:border-rose-400 hover:text-white"><Trash2 size={16} /></button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
