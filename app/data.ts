// ============================================================
//  ✏️  YOUR PORTFOLIO DATA — Edit this file to personalize!
// ============================================================

export const personal = {
  name: "Onkar Patil",
  title: "Developer",
  avatar: "/avatar.png",
  bio: "A Full-Stack Engineer Building web products today clean, exploring decentralized tech tomorrow.",
  location: "Solapur, India",
  email: "onkarpatil9022@gmail.com",
  github: "https://github.com/Onkar9022",
  linkedin: "https://www.linkedin.com/in/onkarpatil9022",
  twitter: "https://x.com/onkarpatil9022",
  resume: "#",
};

export const skills = [
  { name: "JavaScript", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" },
  { name: "TypeScript", url: "https://www.typescriptlang.org/" },
  { name: "C++", url: "https://cplusplus.com/" },
  { name: "React", url: "https://react.dev/" },
  { name: "Nextjs", url: "https://nextjs.org/" },
  { name: "Nodejs", url: "https://nodejs.org/" },
  { name: "Tailwind", url: "https://tailwindcss.com/" },
  { name: "Express", url: "https://expressjs.com/" },
  { name: "Postgres", url: "https://www.postgresql.org/" },
  { name: "MongoDB", url: "https://www.mongodb.com/" },
  { name: "Mongoose", url: "https://mongoosejs.com/" },
  { name: "Prisma", url: "https://www.prisma.io/" },
  { name: "Git", url: "https://git-scm.com/" },
  { name: "GitHub", url: "https://github.com/" },
  { name: "Postman", url: "https://www.postman.com/" },
  { name: "Docker", url: "https://www.docker.com/" },
  { name: "AWS", url: "https://aws.amazon.com/" }
];

// ---------- PROJECTS ----------
export const projects = [
  {
    title: "Incognito Chat",
    timeline: "19-12-2025",
    description: "Incognito Chat is a real-time messaging application built with Next.js, TypeScript, and WebSocket. It allows users to send and receive messages in real-time, with features like  user authentication, and message encryption.",
    tags: ["WebSocket", "Next.js", "TypeScript", "JavaScript", "Tailwindcss", "Postman"],
    github: "https://github.com/Onkar9022/IncognitoChat.git",
    live: "https://incognito-chat-ruby.vercel.app",
    status: "live",   // "live" | "building" | "archived"
  },
  { 
    title: "Project Two",
    description: "Another cool project. Describe the key features and what you learned building it.",
    tags: ["React", "Node.js", "Express"],
    github: "https://github.com/yourusername/project-two",
    live: "",
    status: "building",
  },
  {
    title: "Project Three",
    description: "A third project showcasing your skills in a different area and tech stack.",
    tags: ["JavaScript", "CSS", "HTML"],
    github: "https://github.com/yourusername/project-three",
    live: "https://your-project-3.vercel.app",
    status: "live",
  },
];

// ---------- BLOGS ----------
export type Blog = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  tags: string[];
  gradient: string;
};

export const blogs: Blog[] = [
  {
    slug: "building-real-time-apps-with-websocket-and-nextjs",
    title: "Building Real-Time Apps with WebSocket and Next.js",
    excerpt:
      "A deep dive into how WebSocket works, when to use it over polling, and how to build a production-ready real-time chat app with Next.js, TypeScript, and socket.io.",
    date: "2025-12-19",
    readTime: "12 min read",
    tags: ["WebSocket", "Next.js", "TypeScript", "Real-Time"],
    gradient: "from-blue-500/20 to-violet-500/20",
  },
  {
    slug: "understanding-dynamic-routes-and-slugs-in-nextjs",
    title: "Understanding Dynamic Routes and Slugs in Next.js",
    excerpt:
      "How Next.js App Router handles dynamic segments, catch-all routes, and optional catch-all routes with practical examples.",
    date: "2025-11-10",
    readTime: "7 min read",
    tags: ["Next.js", "Routing", "TypeScript"],
    gradient: "from-zinc-800 to-zinc-900",
  },
];

// ---------- QUOTES ----------
export const quotes = [
  {
    text: "The best way to predict the future is to invent it.",
    author: "Alan Kay",
  },
  {
    text: "Simplicity is the soul of efficiency.",
    author: "Austin Freeman",
  },
  {
    text: "Code is like humor. When you have to explain it, it's bad.",
    author: "Cory House",
  },
  {
    text: "First, solve the problem. Then, write the code.",
    author: "John Johnson",
  },
];

// ---------- CURRENTLY / NOW ----------
export const now = {
  learning: "System design and distributed systems",       // ✏️
  building: "A side project for developers",               // ✏️
  reading: "Clean Code by Robert C. Martin",               // ✏️
  listening: "Lo-fi playlists while coding",               // ✏️
};

// ---------- GEARS / SETUP ----------
export const gears = [
  { category: "Hardware", items: ["MacBook / Laptop", "External monitor", "Mechanical keyboard"] },
  { category: "Editor",   items: ["VS Code", "GitHub Copilot", "Prettier + ESLint"] },
  { category: "Browser",  items: ["Chrome (dev)", "Arc"] },
  { category: "Design",   items: ["Figma", "Excalidraw"] },
  { category: "Tools",    items: ["Git + GitHub", "Postman", "Vercel"] },
];

// ---------- BOOKS ----------
export const books = [
  {
    title: "Clean Code",
    author: "Robert C. Martin",
    status: "reading",   // "reading" | "read" | "want"
    note: "Every developer should read this.",
  },
  {
    title: "The Pragmatic Programmer",
    author: "Andrew Hunt & David Thomas",
    status: "want",
    note: "On my list.",
  },
  {
    title: "Atomic Habits",
    author: "James Clear",
    status: "read",
    note: "Changed how I think about building habits.",
  },
  {
    title: "Deep Work",
    author: "Cal Newport",
    status: "read",
    note: "Essential for staying focused as a developer.",
  },
];

// ---------- MOVIES ----------
export const movies = [
  { title: "The Social Network", year: 2010, note: "The tech origin story." },
  { title: "Interstellar", year: 2014, note: "Visually and intellectually stunning." },
  { title: "Ex Machina", year: 2014, note: "AI, ethics, and beautiful cinematography." },
  { title: "The Imitation Game", year: 2014, note: "Alan Turing's incredible story." },
  { title: "Inception", year: 2010, note: "Mind-bending in the best way." },
];
