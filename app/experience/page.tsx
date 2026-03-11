import type { Metadata } from "next";
import PageShell from "@/app/components/PageShell";
import Experience from "@/app/components/Experience";

export const metadata: Metadata = {
  title: "Experience · Your Name",
  description: "My professional work experience and career history.",
};

export default function ExperiencePage() {
  return (
    <PageShell>
      <Experience />
    </PageShell>
  );
}
