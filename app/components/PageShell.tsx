import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";

export default function PageShell({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative flex min-h-screen flex-col bg-background">
      {/* Vignette glow */}
      <div
        className="pointer-events-none fixed inset-0 z-0"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 50% 0%, rgba(59,130,246,0.07) 0%, transparent 70%)",
        }}
      />

      {/* Sticky Navbar */}
      <Navbar />

      {/* Centered content */}
      <main className="relative z-10 mx-auto w-full max-w-2xl flex-1 px-5 py-10 sm:px-8">
        {children}
      </main>

      <Footer />
    </div>
  );
}
