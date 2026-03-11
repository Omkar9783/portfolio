import Image from "next/image";
import { personal } from "@/app/data";
import { BadgeCheck, Github, Linkedin, Twitter, Mail, FileText } from "lucide-react";
import RotatingText from "./RotatingText";
import Link from "next/link";

const socials = [
  { href: personal.resume, icon: <FileText size={18} />, label: "Resume" },
  { href: personal.linkedin, icon: <Linkedin size={18} />, label: "LinkedIn" },
  { href: personal.twitter, icon: <Twitter size={18} />, label: "Twitter" },
  { href: personal.github, icon: <Github size={18} />, label: "GitHub" },
  { href: `mailto:${personal.email}`, icon: <Mail size={18} />, label: "Email" },
];

export default function Hero() {
  return (
    <section className="py-6">
      <div className="flex flex-col sm:flex-row sm:items-center gap-6 mb-8">
        <Image
          src={personal.avatar}
          alt={personal.name}
          width={100}
          height={100}
          priority
          className="rounded-xl object-cover shadow-sm bg-blue-500/10"
        />
        <div>
          <h1 className="flex items-center gap-2 text-4xl font-serif text-foreground tracking-tight">
            {personal.name}
            <BadgeCheck className="text-blue-500 mt-1" size={20} fill="#3b82f6" stroke="#ffffff" />
            <span className="ml-2 text-[11px] font-mono text-muted-foreground mt-2 hidden sm:inline-block uppercase tracking-wider">
              | solapur , maharashtra IND
            </span>
          </h1>
          <p className="mt-1 font-mono text-sm text-foreground">
            <RotatingText />
          </p>
        </div>
      </div>

      <div className="mb-8">
        <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground font-serif italic border-l-[3px] border-muted-foreground/40 pl-5 ml-1">
          Full-Stack Engineer crafting modern web products and exploring the technologies shaping tomorrow.
        </p>
      </div>

      <div className="flex items-center gap-5">
        {socials.map(({ href, icon, label }) => (
          <Link
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground transition-colors hover:text-foreground"
            aria-label={label}
          >
            {icon}
          </Link>
        ))}
      </div>
    </section>
  );
}
