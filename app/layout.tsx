import type { Metadata } from "next";
import { Inter, Newsreader, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/app/components/ThemeProvider";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import { personal } from "@/app/data";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const newsreader = Newsreader({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-serif" });
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = {
  title: { default: personal.name, template: `%s · ${personal.name}` },
  description: personal.bio,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${newsreader.variable} ${jetbrainsMono.variable} font-sans antialiased`}>
        <ThemeProvider>
          {/* Outer shell */}
          <div className="relative min-h-screen bg-background text-foreground transition-colors duration-500 ease-in-out">
            {/* 3D background grid effect */}
            <div className="fixed inset-0 z-0 h-screen w-screen bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none"></div>

            {/* Subtle blue glow */}
            <div
              aria-hidden
              className="pointer-events-none fixed top-0 left-0 right-0 z-0 h-[500px]"
              style={{
                background: "radial-gradient(circle 400px at 50% -100px, rgba(59,130,246,0.1), transparent)",
              }}
            />

            {/* Content wrapped in bordered container for sleek-portfolio vertical lines */}
            <div className="mx-auto flex min-h-screen max-w-3xl flex-col border-x border-border/50 relative z-10 shadow-sm">
              <div className="px-5 sm:px-8">
                <Navbar />
              </div>

              {/* Centered Page content */}
              <main className="flex-1 px-5 py-10 sm:px-8 bg-background/40 backdrop-blur-[2px]">
                {children}
              </main>

              <div className="px-5 pb-10 sm:px-8 bg-background/40 backdrop-blur-[2px]">
                <Footer />
              </div>
            </div>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
