import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Clock, Calendar, Tag } from "lucide-react";
import { notFound } from "next/navigation";
import { blogs, type Blog } from "@/app/data";

// ── Blog content store ─────────────────────────────────────────────────────
const blogContent: Record<string, React.ReactNode> = {
  "building-real-time-apps-with-websocket-and-nextjs": <WebSocketBlog />,
  "understanding-dynamic-routes-and-slugs-in-nextjs": <DynamicRoutesBlog />,
};

// ── Metadata ───────────────────────────────────────────────────────────────
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = blogs.find((b: Blog) => b.slug === slug);
  if (!post) return { title: "Blog Not Found" };
  return { title: post.title, description: post.excerpt };
}

export function generateStaticParams() {
  return blogs.map((b: Blog) => ({ slug: b.slug }));
}

// ── Page ───────────────────────────────────────────────────────────────────
export default async function BlogPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = blogs.find((b: Blog) => b.slug === slug);
  if (!post) notFound();

  const content = blogContent[slug];

  return (
    <article className="py-8 max-w-2xl mx-auto">
      {/* Back */}
      <Link
        href="/blogs"
        className="mb-8 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
      >
        <ArrowLeft size={14} />
        All Posts
      </Link>

      {/* Header */}
      <header className="mb-10 mt-6">
        <div className="mb-3 flex flex-wrap gap-2">
          {post.tags.map((tag: string) => (
            <span
              key={tag}
              className="inline-flex items-center gap-1 rounded-full border border-border/60 px-2.5 py-0.5 text-xs text-muted-foreground"
            >
              <Tag size={10} />
              {tag}
            </span>
          ))}
        </div>
        <h1 className="mb-4 text-3xl font-bold font-serif text-foreground leading-tight">
          {post.title}
        </h1>
        <p className="mb-4 text-base text-muted-foreground leading-relaxed">
          {post.excerpt}
        </p>
        <div className="flex items-center gap-4 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <Calendar size={12} />
            {new Date(post.date).toLocaleDateString("en-IN", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </span>
          <span className="flex items-center gap-1">
            <Clock size={12} />
            {post.readTime}
          </span>
        </div>
      </header>

      <div className="h-px bg-border/50 mb-10" />

      {/* Content */}
      <div className="prose-blog">{content}</div>

      {/* Footer nav */}
      <div className="mt-14 h-px bg-border/50" />
      <div className="mt-8 flex justify-center">
        <Link
          href="/blogs"
          className="group flex items-center gap-2 rounded-md border border-dashed border-border/80 px-4 py-2 text-sm text-foreground transition-colors hover:border-foreground/40 hover:bg-muted/30"
        >
          <ArrowLeft size={14} className="text-muted-foreground" />
          Back to all posts
        </Link>
      </div>
    </article>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// BLOG 1 — Building Real-Time Apps with WebSocket and Next.js
// ═══════════════════════════════════════════════════════════════════════════
function WebSocketBlog() {
  return (
    <div className="space-y-10 text-sm leading-7 text-foreground/90">

      {/* Intro */}
      <Section>
        <P>
          When I built <strong>Incognito Chat</strong> — a real-time anonymous
          messaging app — the biggest decision was choosing how to push data
          from the server to every connected client instantly. HTTP polling felt
          hacky. Server-Sent Events only go one way. WebSocket was the right
          answer. This post is a complete, production-oriented guide to
          understanding and implementing WebSocket in a{" "}
          <strong>Next.js + TypeScript</strong> application.
        </P>
      </Section>

      {/* 1. What is WebSocket */}
      <Section>
        <H2 n="1">What Is WebSocket?</H2>
        <P>
          WebSocket is a <em>full-duplex communication protocol</em> built on
          top of a single TCP connection. Unlike HTTP, which follows a
          strict request → response cycle, WebSocket keeps the connection alive
          so both the client and server can push data at any time without
          re-establishing the connection.
        </P>
        <P>The handshake starts as an HTTP request with an{" "}
          <Code>Upgrade</Code> header:
        </P>
        <Pre>{`GET /chat HTTP/1.1
Host: chat.example.com
Upgrade: websocket
Connection: Upgrade
Sec-WebSocket-Key: dGhlIHNhbXBsZSBub25jZQ==
Sec-WebSocket-Version: 13`}</Pre>
        <P>
          Once the server responds with <Code>101 Switching Protocols</Code>,
          the channel is open — no more HTTP overhead per message.
        </P>
      </Section>

      {/* 2. WebSocket vs Polling vs SSE */}
      <Section>
        <H2 n="2">WebSocket vs Polling vs SSE</H2>
        <P>
          Before picking a real-time strategy, understand the trade-offs:
        </P>
        <Table
          headers={["Strategy", "Direction", "Latency", "Overhead", "Best For"]}
          rows={[
            ["Short Polling", "Client → Server", "High", "Very High", "Simple dashboards"],
            ["Long Polling", "Client → Server", "Medium", "High", "Basic notifications"],
            ["SSE", "Server → Client only", "Low", "Low", "Live feeds, logs"],
            ["WebSocket", "Bidirectional", "Very Low", "Very Low", "Chat, games, collab"],
          ]}
        />
        <P>
          <strong>Rule of thumb:</strong> if you need the client to send data
          back to the server in real time (messages, cursor positions, game
          events), use WebSocket. If it is broadcast-only (stock prices, alerts),
          SSE is simpler.
        </P>
      </Section>

      {/* 3. Project setup */}
      <Section>
        <H2 n="3">Setting Up the Next.js Project</H2>
        <Pre>{`npx create-next-app@latest incognito-chat \\
  --typescript --tailwind --app --src-dir
cd incognito-chat
npm install socket.io socket.io-client`}</Pre>
        <P>
          We use <strong>socket.io</strong> instead of raw WebSocket because it
          adds automatic reconnection, rooms, namespaces, and a reliable
          fallback to long-polling when WebSocket is unavailable (useful in
          corporate proxies).
        </P>
      </Section>

      {/* 4. Server */}
      <Section>
        <H2 n="4">Creating the WebSocket Server</H2>
        <P>
          Next.js App Router does not natively expose a Node.js{" "}
          <Code>http.Server</Code>. The cleanest pattern is a custom server
          file:
        </P>
        <FileName>server.ts</FileName>
        <Pre>{`import { createServer } from "http";
import { parse } from "url";
import next from "next";
import { Server as IOServer } from "socket.io";

const dev = process.env.NODE_ENV !== "production";
const app = next({ dev });
const handle = app.getRequestHandler();

app.prepare().then(() => {
  const httpServer = createServer((req, res) => {
    const parsedUrl = parse(req.url!, true);
    handle(req, res, parsedUrl);
  });

  const io = new IOServer(httpServer, {
    cors: { origin: "*", methods: ["GET", "POST"] },
  });

  io.on("connection", (socket) => {
    console.log("🟢 Client connected:", socket.id);

    // Join a named room (channel / chat room)
    socket.on("join_room", (room: string) => {
      socket.join(room);
      socket.to(room).emit("user_joined", { id: socket.id });
    });

    // Broadcast a message to the room
    socket.on("send_message", (payload: {
      room: string;
      text: string;
      username: string;
    }) => {
      io.to(payload.room).emit("receive_message", {
        ...payload,
        id: crypto.randomUUID(),
        timestamp: Date.now(),
      });
    });

    socket.on("disconnect", () => {
      console.log("🔴 Client disconnected:", socket.id);
    });
  });

  httpServer.listen(3000, () => {
    console.log("🚀 Server ready on http://localhost:3000");
  });
});`}</Pre>
        <P>
          Update <Code>package.json</Code> to run the custom server:
        </P>
        <Pre>{`"scripts": {
  "dev": "tsx server.ts",
  "build": "next build",
  "start": "NODE_ENV=production tsx server.ts"
}`}</Pre>
      </Section>

      {/* 5. Client hook */}
      <Section>
        <H2 n="5">Custom Hook — useSocket</H2>
        <P>
          Centralise all socket logic in a custom hook so any component can
          subscribe to events without managing the socket lifecycle individually.
        </P>
        <FileName>hooks/useSocket.ts</FileName>
        <Pre>{`"use client";
import { useEffect, useRef, useState } from "react";
import { io, Socket } from "socket.io-client";

export type Message = {
  id: string;
  room: string;
  text: string;
  username: string;
  timestamp: number;
};

export function useSocket(room: string, username: string) {
  const socketRef = useRef<Socket | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    const socket = io(process.env.NEXT_PUBLIC_SOCKET_URL ?? "", {
      transports: ["websocket"],           // skip polling upgrade
      reconnectionAttempts: 5,
      reconnectionDelay: 1000,
    });

    socketRef.current = socket;

    socket.on("connect", () => {
      setConnected(true);
      socket.emit("join_room", room);
    });

    socket.on("receive_message", (msg: Message) => {
      setMessages((prev) => [...prev, msg]);
    });

    socket.on("disconnect", () => setConnected(false));

    return () => {
      socket.disconnect();
    };
  }, [room]);

  const sendMessage = (text: string) => {
    socketRef.current?.emit("send_message", { room, text, username });
  };

  return { messages, connected, sendMessage };
}`}</Pre>
        <Callout type="tip">
          Always return a cleanup function from <Code>useEffect</Code> that
          calls <Code>socket.disconnect()</Code> — otherwise you accumulate
          phantom connections every time React remounts the component in
          StrictMode.
        </Callout>
      </Section>

      {/* 6. Chat UI */}
      <Section>
        <H2 n="6">Building the Chat UI</H2>
        <FileName>app/chat/[room]/page.tsx</FileName>
        <Pre>{`"use client";
import { useState, useRef, useEffect } from "react";
import { useSocket } from "@/hooks/useSocket";

export default function ChatRoom({
  params,
}: {
  params: { room: string };
}) {
  const username = useRef(
    "user_" + Math.random().toString(36).slice(2, 7)
  ).current;

  const { messages, connected, sendMessage } = useSocket(
    params.room,
    username
  );
  const [input, setInput] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to latest message
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;
    sendMessage(input.trim());
    setInput("");
  };

  return (
    <div className="flex h-screen flex-col bg-background text-foreground">
      {/* Header */}
      <header className="flex items-center gap-3 border-b px-4 py-3">
        <span className={
          \`h-2 w-2 rounded-full \${connected ? "bg-green-500" : "bg-red-500"}\`
        } />
        <h1 className="font-mono text-sm">
          #{params.room}
        </h1>
      </header>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-3">
        {messages.map((msg) => (
          <div key={msg.id} className={
            \`flex flex-col \${
              msg.username === username ? "items-end" : "items-start"
            }\`
          }>
            <p className="text-xs text-muted-foreground mb-1">
              {msg.username}
            </p>
            <div className={
              \`max-w-xs rounded-2xl px-4 py-2 text-sm \${
                msg.username === username
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted"
              }\`
            }>
              {msg.text}
            </div>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className="border-t px-4 py-3 flex gap-2">
        <input
          className="flex-1 rounded-lg border bg-background px-3 py-2 text-sm outline-none"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
          placeholder="Type a message…"
        />
        <button
          onClick={handleSend}
          className="rounded-lg bg-primary px-4 py-2 text-sm text-primary-foreground"
        >
          Send
        </button>
      </div>
    </div>
  );
}`}</Pre>
      </Section>

      {/* 7. Performance */}
      <Section>
        <H2 n="7">Performance Considerations</H2>

        <H3>7.1 Rooms and Namespaces</H3>
        <P>
          Instead of broadcasting every message to every connected socket, use
          socket.io <strong>rooms</strong>. Only sockets inside the room receive
          the event — critical at scale.
        </P>
        <Pre>{`// ✅ Targeted — only users in "room-123" receive it
io.to("room-123").emit("receive_message", payload);

// ❌ Broadcast to ALL connected clients
io.emit("receive_message", payload);`}</Pre>

        <H3>7.2 Throttle High-Frequency Events</H3>
        <P>
          Typing indicators, cursor movements, and similar events fire many
          times per second. Throttle them on the client before emitting:
        </P>
        <Pre>{`import { throttle } from "lodash-es";

const emitTyping = throttle(() => {
  socket.emit("typing", { room, username });
}, 500);               // At most once every 500 ms`}</Pre>

        <H3>7.3 Connection Limits & Redis Adapter</H3>
        <P>
          A single Node.js process can handle ~10–50k concurrent WebSocket
          connections depending on message frequency. When you need to scale
          horizontally across multiple servers, use the{" "}
          <strong>socket.io Redis adapter</strong> to synchronise events between
          instances:
        </P>
        <Pre>{`import { createAdapter } from "@socket.io/redis-adapter";
import { createClient } from "redis";

const pubClient = createClient({ url: process.env.REDIS_URL });
const subClient = pubClient.duplicate();

await Promise.all([pubClient.connect(), subClient.connect()]);
io.adapter(createAdapter(pubClient, subClient));`}</Pre>
      </Section>

      {/* 8. Security */}
      <Section>
        <H2 n="8">Security</H2>
        <BulletList items={[
          <><strong>JWT Authentication on connect:</strong> Validate a token in the <Code>io.use()</Code> middleware before allowing the socket to join any room.</>,
          <><strong>Input sanitization:</strong> Never trust client payloads. Validate with zod on the server before broadcasting.</>,
          <><strong>Rate limiting:</strong> Use <Code>socket.io-rate-limiter</Code> or custom middleware to prevent spam.</>,
          <><strong>CORS:</strong> Set <Code>origin</Code> to your exact domain, never <Code>&quot;*&quot;</Code> in production.</>,
        ]} />
        <Pre>{`// Auth middleware
io.use(async (socket, next) => {
  const token = socket.handshake.auth.token as string;
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET!);
    socket.data.user = decoded;
    next();
  } catch {
    next(new Error("Unauthorized"));
  }
});`}</Pre>
      </Section>

      {/* 9. Deployment */}
      <Section>
        <H2 n="9">Deploying to Production</H2>
        <Callout type="important">
          Vercel Serverless Functions do NOT support persistent WebSocket
          connections. Deploy to a platform that gives you a long-running Node
          process: <strong>Railway, Render, Fly.io, DigitalOcean, or a VPS</strong>.
        </Callout>
        <P>A simple <Code>Dockerfile</Code> for containerised deployments:</P>
        <Pre>{`FROM node:20-alpine AS base
WORKDIR /app
COPY package*.json ./
RUN npm ci

FROM base AS builder
COPY . .
RUN npm run build

FROM node:20-alpine AS runner
WORKDIR /app
COPY --from=builder /app .
ENV NODE_ENV=production
EXPOSE 3000
CMD ["node", "dist/server.js"]`}</Pre>
        <P>
          Enable sticky sessions on your load balancer if you run multiple
          instances without the Redis adapter — otherwise a client may
          reconnect to a different server that doesn't have its room state.
        </P>
      </Section>

      {/* Checklist */}
      <Section>
        <H2>Checklist</H2>
        <CheckGroup label="Low Priority" items={[
          "Use compression middleware to gzip WebSocket frames",
          "Set a meaningful pingTimeout and pingInterval in socket.io options",
          "Namespace your sockets (/chat, /notifications) for logical separation",
        ]} />
        <CheckGroup label="Medium Priority" items={[
          "Throttle high-frequency events (typing, cursor, presence)",
          "Persist messages to a database (Postgres/Redis streams)",
          "Add reconnection UI feedback for dropped connections",
          "Log socket events with structured logging (pino, winston)",
        ]} />
        <CheckGroup label="High Priority" items={[
          "Authenticate every socket in io.use() middleware",
          "Use rooms instead of broadcasting to all clients",
          "Sanitize and validate all incoming payloads with zod",
          "Set CORS origin to explicit domains in production",
          "Deploy on a long-running Node.js host (not serverless)",
          "Test with Redis adapter at scale",
        ]} />
      </Section>

      {/* Links */}
      <Section>
        <H2>Links / Resources / References</H2>
        <ul className="space-y-2">
          {[
            ["Socket.io Official Docs", "https://socket.io/docs/v4/"],
            ["Next.js Custom Server", "https://nextjs.org/docs/pages/building-your-application/configuring/custom-server"],
            ["WebSocket API — MDN", "https://developer.mozilla.org/en-US/docs/Web/API/WebSocket"],
            ["Socket.io Redis Adapter", "https://socket.io/docs/v4/redis-adapter/"],
            ["Incognito Chat (Live)", "https://incognito-chat-ruby.vercel.app"],
            ["Incognito Chat GitHub", "https://github.com/Onkar9022/IncognitoChat.git"],
          ].map(([label, href]) => (
            <li key={href}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-500 underline underline-offset-4 hover:text-blue-400 text-sm"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </Section>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// BLOG 2 — Dynamic Routes stub
// ═══════════════════════════════════════════════════════════════════════════
function DynamicRoutesBlog() {
  return (
    <div className="space-y-8 text-sm leading-7 text-foreground/90">
      <Section>
        <P>
          Next.js App Router uses folder names wrapped in square brackets to
          create dynamic URL segments. This post covers{" "}
          <Code>[slug]</Code>, <Code>[...rest]</Code>, and{" "}
          <Code>[[...rest]]</Code> with practical examples from real projects.
        </P>
      </Section>
      <Section>
        <H2 n="1">Single Dynamic Segment — [slug]</H2>
        <P>
          A folder named <Code>[slug]</Code> matches any single path segment.
          The value is accessible via <Code>params.slug</Code> in Server
          Components.
        </P>
        <Pre>{`// app/blog/[slug]/page.tsx
export default async function BlogPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <h1>{slug}</h1>;
}`}</Pre>
      </Section>
      <Section>
        <H2 n="2">Catch-All Routes — [...rest]</H2>
        <P>
          Prefix with <Code>...</Code> to match multiple segments:{" "}
          <Code>/docs/a/b/c</Code> → <Code>params.rest = [&quot;a&quot;, &quot;b&quot;, &quot;c&quot;]</Code>.
        </P>
        <Pre>{`// app/docs/[...rest]/page.tsx
export default async function DocsPage({
  params,
}: {
  params: Promise<{ rest: string[] }>;
}) {
  const { rest } = await params;
  return <p>Segments: {rest.join(" / ")}</p>;
}`}</Pre>
      </Section>
      <Section>
        <H2 n="3">Optional Catch-All — [[...rest]]</H2>
        <P>
          Double brackets make the segment optional — the route also matches the
          root path <Code>/docs</Code> where{" "}
          <Code>params.rest</Code> is <Code>undefined</Code>.
        </P>
      </Section>
      <Section>
        <H2>Links / Resources</H2>
        <ul className="space-y-2">
          {[
            ["Next.js Dynamic Routes Docs", "https://nextjs.org/docs/app/building-your-application/routing/dynamic-routes"],
            ["generateStaticParams", "https://nextjs.org/docs/app/api-reference/functions/generate-static-params"],
          ].map(([label, href]) => (
            <li key={href}>
              <a href={href} target="_blank" rel="noopener noreferrer"
                className="text-blue-500 underline underline-offset-4 hover:text-blue-400 text-sm">
                {label}
              </a>
            </li>
          ))}
        </ul>
      </Section>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// Shared blog primitives
// ═══════════════════════════════════════════════════════════════════════════
function Section({ children }: { children: React.ReactNode }) {
  return <section className="space-y-4">{children}</section>;
}
function H2({ n, children }: { n?: string | number; children: React.ReactNode }) {
  return (
    <h2 className="text-xl font-bold font-serif text-foreground mt-2">
      {n ? `${n}. ` : ""}{children}
    </h2>
  );
}
function H3({ children }: { children: React.ReactNode }) {
  return <h3 className="text-base font-semibold text-foreground">{children}</h3>;
}
function P({ children }: { children: React.ReactNode }) {
  return <p className="text-sm leading-7 text-foreground/80">{children}</p>;
}
function Code({ children }: { children: React.ReactNode }) {
  return (
    <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs text-foreground/90">
      {children}
    </code>
  );
}
function Pre({ children }: { children: React.ReactNode }) {
  return (
    <pre className="overflow-x-auto rounded-xl border border-border/50 bg-muted/60 px-5 py-4 font-mono text-xs text-foreground/85 leading-6 whitespace-pre-wrap">
      {children}
    </pre>
  );
}
function FileName({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-1 font-mono text-xs text-muted-foreground">
      📄 {children}
    </p>
  );
}
function Callout({ type, children }: { type: "tip" | "important" | "warning"; children: React.ReactNode }) {
  const styles = {
    tip: "border-green-500/30 bg-green-500/5 text-green-700 dark:text-green-400",
    important: "border-blue-500/30 bg-blue-500/5 text-blue-700 dark:text-blue-400",
    warning: "border-yellow-500/30 bg-yellow-500/5 text-yellow-700 dark:text-yellow-400",
  };
  const icons = { tip: "💡", important: "ℹ️", warning: "⚠️" };
  return (
    <div className={`rounded-xl border px-4 py-3 text-sm leading-6 ${styles[type]}`}>
      {icons[type]} {children}
    </div>
  );
}
function Table({ headers, rows }: { headers: string[]; rows: string[][] }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-border/50">
      <table className="w-full text-xs">
        <thead>
          <tr className="border-b border-border/50 bg-muted/40">
            {headers.map((h) => (
              <th key={h} className="px-4 py-2.5 text-left font-semibold text-foreground/70">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className="border-b border-border/30 last:border-0 hover:bg-muted/20 transition-colors">
              {row.map((cell, j) => (
                <td key={j} className="px-4 py-2.5 text-foreground/80">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
function BulletList({ items }: { items: React.ReactNode[] }) {
  return (
    <ul className="space-y-2 pl-4">
      {items.map((item, i) => (
        <li key={i} className="flex gap-2 text-sm text-foreground/80">
          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-muted-foreground" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
function CheckGroup({ label, items }: { label: string; items: string[] }) {
  const color =
    label === "High Priority"
      ? "text-red-500"
      : label === "Medium Priority"
      ? "text-yellow-500"
      : "text-green-500";
  return (
    <div className="rounded-xl border border-border/50 p-4 space-y-2">
      <p className={`text-xs font-semibold uppercase tracking-widest ${color}`}>
        {label}
      </p>
      {items.map((item) => (
        <label key={item} className="flex items-start gap-2.5 text-sm text-foreground/80 cursor-pointer">
          <input type="checkbox" className="mt-0.5 shrink-0 accent-primary" />
          {item}
        </label>
      ))}
    </div>
  );
}
