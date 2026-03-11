import type { Metadata } from "next";
import { movies } from "@/app/data";

export const metadata: Metadata = { title: "Movies" };

export default function MoviesPage() {
  return (
    <div className="py-10">
      <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-muted-foreground">Favorites</p>
      <h1 className="mb-2 text-2xl font-bold text-foreground">Movies</h1>
      <p className="mb-8 text-sm text-muted-foreground">
        A curated list of films that inspired or moved me.
      </p>
      <div className="flex flex-col gap-3">
        {movies.map((movie, i) => (
          <div
            key={movie.title}
            className="flex items-start gap-4 rounded-xl border border-border bg-card px-5 py-4 transition-colors hover:border-foreground/20"
          >
            <span className="text-xs font-mono text-muted-foreground w-5 shrink-0 pt-0.5">
              {String(i + 1).padStart(2, "0")}
            </span>
            <div>
              <p className="text-sm font-semibold text-foreground">
                {movie.title}{" "}
                <span className="text-xs font-normal text-muted-foreground">({movie.year})</span>
              </p>
              {movie.note && (
                <p className="mt-0.5 text-xs text-muted-foreground">{movie.note}</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
