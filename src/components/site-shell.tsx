import Link from "next/link";
import { GitBranch, Link2, Mail } from "lucide-react";
import { siteConfig } from "@/data/portfolio";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/skills", label: "Skills" },
  { href: "/experience", label: "Experience" },
  { href: "/education", label: "Education" },
  { href: "/projects", label: "Projects" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
  { href: "/dashboard", label: "Dashboard" },
];

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(34,211,238,0.16),_transparent_22%),radial-gradient(circle_at_bottom_right,_rgba(59,130,246,0.16),_transparent_24%),#020617] text-zinc-100">
      <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-3 py-3 sm:px-6 sm:py-6 lg:px-8 lg:py-8">
        <header className="sticky top-3 z-30 mb-6 rounded-[1.5rem] border border-white/10 bg-slate-950/80 px-3 py-3 shadow-[0_0_0_1px_rgba(255,255,255,0.02)] backdrop-blur-xl sm:top-4 sm:mb-8 sm:px-4 sm:py-3 lg:px-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <Link href="/" className="text-center text-sm font-semibold uppercase tracking-[0.3em] text-white sm:text-left">
              {siteConfig.name}
            </Link>
            <nav className="flex flex-wrap items-center justify-center gap-1.5 text-sm text-zinc-400 sm:justify-end">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "rounded-full px-3 py-2 transition hover:bg-white/10 hover:text-white",
                    item.href === "/dashboard" && "bg-cyan-500/10 text-cyan-200"
                  )}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        </header>

        <main className="flex-1">{children}</main>

        <footer className="mt-12 border-t border-white/10 pt-8 text-sm text-zinc-400 sm:mt-16">
          <div className="flex flex-col items-center gap-4 text-center md:flex-row md:items-center md:justify-between md:text-left">
            <p>© 2026 {siteConfig.name}. Crafted for a thoughtful, modern engineering portfolio.</p>
            <div className="flex items-center gap-3">
              <a href={siteConfig.socialLinks[0].href} aria-label="GitHub" className="rounded-full border border-white/10 p-2 transition hover:border-cyan-400 hover:text-white">
                <GitBranch size={16} />
              </a>
              <a href={siteConfig.socialLinks[1].href} aria-label="LinkedIn" className="rounded-full border border-white/10 p-2 transition hover:border-cyan-400 hover:text-white">
                <Link2 size={16} />
              </a>
              <a href={siteConfig.socialLinks[2].href} aria-label="Email" className="rounded-full border border-white/10 p-2 transition hover:border-cyan-400 hover:text-white">
                <Mail size={16} />
              </a>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
