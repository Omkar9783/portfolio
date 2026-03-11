"use client";
import { useState, useEffect } from "react";
import { quotes } from "@/app/data";

export default function RotatingQuotes() {
  const [index, setIndex] = useState(0);
  const [fade, setFade] = useState("opacity-100");

  useEffect(() => {
    const interval = setInterval(() => {
      setFade("opacity-0"); // Start fade out
      setTimeout(() => {
        setIndex((prev) => (prev + 1) % quotes.length);
        setFade("opacity-100"); // Fade back in with new quote
      }, 500); // 500ms for transition
    }, 4000); // Change quote every 4 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-6 overflow-hidden">
      <h2 className="mb-6 text-2xl font-serif text-foreground">
        Quotes <span className="text-muted-foreground font-light">#</span>
      </h2>
      <div className="flex flex-col gap-2 rounded-xl border border-dashed border-border/60 bg-card/40 p-6 min-h-[140px] items-center justify-center text-center">
        <div className={`transition-opacity duration-500 ease-in-out ${fade}`}>
          <p className="font-serif italic text-lg text-foreground mb-3 before:content-['\201C'] after:content-['\201D']">
            {quotes[index].text}
          </p>
          <p className="font-mono text-xs text-muted-foreground uppercase tracking-widest">
            — {quotes[index].author}
          </p>
        </div>
      </div>
    </section>
  );
}
