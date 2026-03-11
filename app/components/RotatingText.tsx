"use client";
import { useEffect, useState } from "react";

export default function RotatingText() {
  const words = ["Engineer", "Developer", "Innovator", "Creator"];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % words.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [words.length]);

  return (
    <span className="relative inline-block overflow-hidden align-bottom">
      <span className="inline-block border-b-2 border-yellow-500 pb-0 transition-all duration-500 mr-1 min-w-[5rem]">
        {words[index]}
      </span>
    </span>
  );
}
