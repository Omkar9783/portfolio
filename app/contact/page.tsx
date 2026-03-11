import { personal } from "@/app/data";
import { Mail, Github, Linkedin, Twitter } from "lucide-react";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Contact" };

const links = [
  { label: "Email",      value: personal.email,    href: `mailto:${personal.email}`, icon: Mail },
  { label: "GitHub",     value: personal.github.replace("https://", ""),    href: personal.github,    icon: Github },
  { label: "LinkedIn",   value: personal.linkedin.replace("https://", ""),  href: personal.linkedin,  icon: Linkedin },
  { label: "Twitter / X",value: personal.twitter.replace("https://", ""),   href: personal.twitter,   icon: Twitter },
];

export default function ContactPage() {
  return (
    <div className="py-10">
      <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-muted-foreground">Connect</p>
      <h1 className="mb-2 text-2xl font-bold text-foreground">Get in touch</h1>
      <p className="mb-8 text-sm text-muted-foreground">
        Whether you want to collaborate, have a question, or just want to say hi — always happy to chat.
      </p>
      <div className="flex flex-col gap-3">
        {links.map(({ label, value, href, icon: Icon }) => (
          <Link
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 rounded-xl border border-border bg-card px-5 py-4 text-sm transition-colors hover:border-foreground/20 hover:bg-muted/50"
          >
            <Icon size={16} className="shrink-0 text-muted-foreground" />
            <div>
              <p className="font-medium text-foreground">{label}</p>
              <p className="text-xs text-muted-foreground">{value}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
