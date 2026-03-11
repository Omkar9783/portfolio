"use client";
import { personal } from "@/app/data";
import LiveClock from "./LiveClock";
import { useEffect, useState } from "react";

export default function Footer() {
  const [visitors, setVisitors] = useState(3405);

  useEffect(() => {
    // Basic local simulation to show un-hardcoded changing values
    const count = parseInt(localStorage.getItem("visitor_count") || "3405", 10);
    const newCount = count + 1;
    localStorage.setItem("visitor_count", newCount.toString());
    setVisitors(newCount);
  }, []);

  return (
    <footer className="border-t border-border/50 py-8 mt-12">
      <div className="flex flex-col sm:flex-row w-full items-start sm:items-center justify-between gap-4 font-mono text-xs text-muted-foreground">
        
        <div className="flex flex-col gap-1">
          <p>Designed & Developed by <span className="font-semibold text-foreground">{personal.name.split(" ")[0]}</span></p>
          <p>© {new Date().getFullYear()} All rights reserved.</p>
        </div>

        <div className="flex flex-col gap-1 sm:text-right">
          <p className="font-semibold text-foreground">Visitors #{visitors}</p>
          <LiveClock />
        </div>

      </div>
    </footer>
  );
}
