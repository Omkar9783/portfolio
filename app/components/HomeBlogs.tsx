import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { blogs, type Blog } from "@/app/data";

export default function HomeBlogs() {
  const recent = blogs.slice(0, 2);

  return (
    <section className="py-6">
      <h2 className="mb-6 text-2xl font-serif text-foreground">
        Blogs <span className="text-muted-foreground font-light">#</span>
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
        {recent.map((post: Blog, i: number) => (
          <Link
            key={post.slug}
            href={`/blogs/${post.slug}`}
            className="group flex flex-col overflow-hidden rounded-xl border border-border/50 bg-card transition-all hover:border-foreground/30 hover:shadow-sm"
          >
            <div className="p-4 border-b border-border/50 min-h-[80px]">
              <p className="font-mono text-xs text-foreground group-hover:underline decoration-1 underline-offset-4">
                {post.title}
              </p>
              <p className="mt-1 text-xs text-muted-foreground line-clamp-2">
                {post.excerpt}
              </p>
            </div>
            <div
              className={`h-28 w-full bg-gradient-to-tr ${post.gradient} ${
                i === 0 ? "" : "opacity-80"
              }`}
            />
          </Link>
        ))}
      </div>

      <div className="flex justify-center">
        <Link
          href="/blogs"
          className="group flex items-center gap-2 rounded-md border border-dashed border-border/80 px-4 py-2 text-sm text-foreground transition-colors hover:border-foreground/40 hover:bg-muted/30"
        >
          <ArrowUpRight
            size={16}
            className="text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
          view all blogs
        </Link>
      </div>
    </section>
  );
}
