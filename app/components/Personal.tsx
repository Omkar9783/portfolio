import { now } from "@/app/data";
import { BookOpen, Code2, Sprout, Headphones } from "lucide-react";

const rows = [
  { icon: BookOpen,   label: "Reading",   value: now.reading },
  { icon: Code2,      label: "Building",  value: now.building },
  { icon: Sprout,     label: "Learning",  value: now.learning },
  { icon: Headphones, label: "Listening", value: now.listening },
];

export default function Personal() {
  return (
    <section className="py-12">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <p className="mb-2 text-xs font-semibold tracking-widest text-muted-foreground uppercase">
            Personal
          </p>
          <h2 className="text-2xl font-bold text-foreground">What I&apos;m up to</h2>
        </div>
      </div>
      
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {rows.map(({ icon: Icon, label, value }) => (
          <div
            key={label}
            className="group relative overflow-hidden rounded-2xl border border-border/50 bg-card p-5 transition-all hover:bg-muted/50 hover:shadow-sm"
          >
            <div className="mb-3 inline-flex rounded-xl bg-background p-2.5 text-foreground shadow-sm ring-1 ring-border/50 transition-transform group-hover:scale-110">
              <Icon size={18} strokeWidth={2} />
            </div>
            <div>
              <p className="mb-1 text-xs font-medium tracking-wide text-muted-foreground uppercase">{label}</p>
              <p className="font-medium text-foreground text-sm leading-relaxed">{value}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
