import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Clock, Calendar } from "lucide-react";
import { blogs, type Blog } from "@/app/data";

export const metadata: Metadata = { title: "Blog" };

export default function BlogsPage() {
  return (
    <div className="py-10">
      <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
        Blog
      </p>
      <h1 className="mb-2 text-2xl font-bold font-serif text-foreground">Writing</h1>
      <p className="mb-8 text-sm text-muted-foreground">
        Articles about building things, things I&apos;m learning, and ideas.
      </p>

      <div className="flex flex-col gap-5">
        {blogs.map((post: Blog) => (
          <Link
            key={post.slug}
            href={`/blogs/${post.slug}`}
            className="group rounded-xl border border-border/50 bg-card p-5 transition-all hover:border-foreground/30 hover:shadow-sm"
          >
            {/* gradient strip */}
            <div
              className={`mb-4 h-1.5 w-16 rounded-full bg-gradient-to-r ${post.gradient} opacity-80`}
            />

            {/* Title */}
            <h2 className="mb-2 font-bold font-serif text-foreground group-hover:underline decoration-1 underline-offset-4">
              {post.title}
            </h2>

            {/* Excerpt */}
            <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
              {post.excerpt}
            </p>

            {/* Meta + Tags */}
            <div className="flex flex-wrap items-center gap-3">
              <span className="flex items-center gap-1 text-xs text-muted-foreground">
                <Calendar size={11} />
                {new Date(post.date).toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                })}
              </span>
              <span className="flex items-center gap-1 text-xs text-muted-foreground">
                <Clock size={11} />
                {post.readTime}
              </span>
              <span className="ml-auto flex items-center gap-1 text-xs text-muted-foreground group-hover:text-foreground transition-colors">
                Read
                <ArrowUpRight
                  size={12}
                  className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </span>
            </div>

            {/* Tags */}
            <div className="mt-3 flex flex-wrap gap-1.5">
              {post.tags.map((tag: string) => (
                <span
                  key={tag}
                  className="rounded-full border border-border/50 px-2.5 py-0.5 text-xs text-muted-foreground"
                >
                  {tag}
                </span>
              ))}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
