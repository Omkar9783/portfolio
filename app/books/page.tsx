import type { Metadata } from "next";
import { books } from "@/app/data";

export const metadata: Metadata = { title: "Books" };

const statusStyle: Record<string, { label: string; className: string }> = {
  reading: { label: "Reading", className: "text-blue-500 bg-blue-500/10" },
  read:    { label: "Read ✓",  className: "text-green-600 bg-green-500/10" },
  want:    { label: "Want",    className: "text-yellow-600 bg-yellow-500/10" },
};

export default function BooksPage() {
  return (
    <div className="py-10">
      <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-muted-foreground">Library</p>
      <h1 className="mb-2 text-2xl font-bold text-foreground">Books</h1>
      <p className="mb-8 text-sm text-muted-foreground">
        Books I&apos;ve read, am reading, or want to read.
      </p>
      <div className="flex flex-col gap-3">
        {books.map((book) => {
          const s = statusStyle[book.status];
          return (
            <div
              key={book.title}
              className="flex items-start justify-between gap-4 rounded-xl border border-border bg-card px-5 py-4 transition-colors hover:border-foreground/20"
            >
              <div>
                <p className="font-semibold text-foreground text-sm">{book.title}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{book.author}</p>
                {book.note && (
                  <p className="text-xs text-muted-foreground mt-1.5 italic">{book.note}</p>
                )}
              </div>
              <span className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-medium ${s.className}`}>
                {s.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
