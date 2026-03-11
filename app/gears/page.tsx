import type { Metadata } from "next";
import { gears } from "@/app/data";
import { Monitor, Code, Globe, Palette, Box } from "lucide-react";

export const metadata: Metadata = { title: "Gears" };

const categoryIcons: Record<string, React.ElementType> = {
  Hardware: Monitor,
  Editor: Code,
  Browser: Globe,
  Design: Palette,
  Tools: Box,
};

export default function GearsPage() {
  return (
    <div className="py-10">
      <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-muted-foreground">Setup</p>
      <h1 className="mb-2 text-2xl font-bold text-foreground">Gears</h1>
      <p className="mb-8 text-sm text-muted-foreground">
        Tools and hardware I use day-to-day for development and creativity.
      </p>
      <div className="flex flex-col gap-6">
        {gears.map(({ category, items }) => {
          const Icon = categoryIcons[category] || Box;
          return (
            <div key={category}>
              <h2 className="mb-3 flex items-center gap-2 text-sm font-semibold text-foreground">
                <Icon size={16} className="text-muted-foreground" />
                {category}
              </h2>
              <div className="flex flex-col gap-2">
                {items.map((item) => (
                  <div
                    key={item}
                    className="rounded-lg border border-border bg-card px-4 py-2.5 text-sm text-muted-foreground transition-colors hover:border-foreground/20"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
