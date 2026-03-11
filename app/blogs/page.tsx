import { PenTool } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Blog" };

export default function BlogsPage() {
  return (
    <div className="py-10">
      <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-muted-foreground">Blog</p>
      <h1 className="mb-4 text-2xl font-bold text-foreground">Writing</h1>
      <div className="rounded-xl border border-border bg-card p-8">
        <div className="mb-4 inline-flex rounded-full bg-muted p-3 text-muted-foreground">
          <PenTool size={24} />
        </div>
        <p className="text-sm font-semibold text-foreground">Coming soon.</p>
        <p className="mt-1 text-sm text-muted-foreground">
          Working on articles about development, things I&apos;m learning, and ideas. Check back soon.
        </p>
      </div>
    </div>
  );
}
