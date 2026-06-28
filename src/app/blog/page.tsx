import type { Metadata } from "next";
import Link from "next/link";
import { AnimatedSection } from "@/components/animated-section";
import { SectionHeading } from "@/components/section-heading";
import { blogPosts, siteConfig } from "@/data/portfolio";

export const metadata: Metadata = {
  title: `Blog | ${siteConfig.name}`,
  description: "Notes and reflections on engineering, design, and building thoughtful technical products.",
};

export default function BlogPage() {
  return (
    <div className="space-y-8 py-8 sm:py-12">
      <AnimatedSection>
        <SectionHeading eyebrow="Blog" title="An ongoing journal of lessons, experiments, and product thinking." align="center" />
      </AnimatedSection>

      <div className="grid gap-6 md:grid-cols-2">
        {blogPosts.map((post, index) => (
          <AnimatedSection key={post.slug} delay={index * 0.05}>
            <article className="rounded-[2rem] border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
              <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">{post.publishedAt}</p>
              <h3 className="mt-4 text-2xl font-semibold text-white">{post.title}</h3>
              <p className="mt-4 text-lg leading-8 text-zinc-400">{post.excerpt}</p>
              <Link href={`/blog/${post.slug}`} className="mt-8 inline-flex text-sm font-medium text-cyan-300 transition hover:text-cyan-200">
                Read more →
              </Link>
            </article>
          </AnimatedSection>
        ))}
      </div>
    </div>
  );
}
