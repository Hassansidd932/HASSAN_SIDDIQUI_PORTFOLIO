import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { blogPosts, siteConfig } from "@/data/portfolio";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((entry) => entry.slug === slug);

  return {
    title: `${post?.title || "Blog Post"} | ${siteConfig.name}`,
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = blogPosts.find((entry) => entry.slug === slug);

  if (!post) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-3xl space-y-8 py-8 sm:py-12">
      <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
        <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">{post.publishedAt}</p>
        <h1 className="mt-4 text-3xl font-semibold text-white">{post.title}</h1>
        <p className="mt-6 text-lg leading-8 text-zinc-400">{post.excerpt}</p>
      </div>
      <Link href="/blog" className="text-sm font-medium text-cyan-300 transition hover:text-cyan-200">
        ← Back to blog
      </Link>
    </div>
  );
}
