import type { Metadata } from "next";
import Projects from "@/app/components/Projects";

export const metadata: Metadata = { title: "Projects" };

export default function ProjectsPage() {
  return <Projects />;
}
