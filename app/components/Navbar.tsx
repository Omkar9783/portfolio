"use client";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { Moon, Sun, Monitor } from "lucide-react";
import { personal } from "@/app/data";

const links = [
  { label: "home",     href: "/" },
  { label: "projects", href: "/projects" },
  { label: "blogs",    href: "/blogs" },
  { label: "resume",   href: "/resume" },
];

export default function Navbar() {
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <header className="sticky top-0 z-50 pt-5 pb-4 bg-background/90 backdrop-blur-md">
      <div className="flex w-full flex-wrap items-center justify-between gap-y-4 gap-x-2">
        
        {/* Nav links */}
        <nav className="flex items-center gap-3 sm:gap-5">
          {links.map((link) => {
            const isActive = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-[14px] sm:text-[15px] transition-all relative group shrink-0 ${
                  isActive ? "text-foreground font-medium" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {link.label}
                <span className={`absolute -bottom-1 left-0 h-[2px] bg-foreground transition-all duration-300 ${
                  isActive && link.label !== "resume" ? "w-full" : "w-0 group-hover:w-full"
                }`}></span>
              </Link>
            )
          })}
        </nav>

        {/* Theme toggle group */}
        <div className="flex w-[96px] sm:w-[104px] h-[32px] sm:h-[36px] shrink-0 items-center justify-center gap-1 rounded-full border border-border/60 bg-card/50 px-1 shadow-sm">
          {mounted ? (
            <>
              <button
                onClick={() => setTheme("system")}
                className={`rounded-full p-1.5 transition-all duration-200 ${theme === "system" ? "bg-foreground text-background shadow-md scale-105" : "text-muted-foreground hover:text-foreground hover:bg-muted/50"}`}
                aria-label="System theme"
              >
                <Monitor size={14} />
              </button>
              <button
                onClick={() => setTheme("light")}
                className={`rounded-full p-1.5 transition-all duration-200 ${theme === "light" ? "bg-foreground text-background shadow-md scale-105" : "text-muted-foreground hover:text-foreground hover:bg-muted/50"}`}
                aria-label="Light theme"
              >
                <Sun size={14} />
              </button>
              <button
                onClick={() => setTheme("dark")}
                className={`rounded-full p-1.5 transition-all duration-200 ${theme === "dark" ? "bg-foreground text-background shadow-md scale-105" : "text-muted-foreground hover:text-foreground hover:bg-muted/50"}`}
                aria-label="Dark theme"
              >
                <Moon size={14} />
              </button>
            </>
          ) : (
            <div className="w-full h-full" />
          )}
        </div>
      </div>
    </header>
  );
}
