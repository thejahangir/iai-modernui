import { ReactNode } from "react";
import { motion } from "motion/react";
import Navbar from "./Navbar";
import Footer from "./Footer";

type PublicPageLayoutProps = {
  badge: string;
  title: ReactNode;
  subtitle: string;
  children: ReactNode;
};

/**
 * Shared layout wrapper for public informational pages (About, Careers, Blog, FAQ, Contact).
 */
export default function PublicPageLayout({
  badge,
  title,
  subtitle,
  children,
}: PublicPageLayoutProps) {
  return (
    <div className="min-h-screen flex flex-col selection:bg-primary selection:text-white">
      <Navbar />

      <main className="flex-1 relative pt-32 pb-24 lg:pt-40 overflow-hidden">
        {/* Background gradient orbs matching Hero */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 pointer-events-none">
          <div className="absolute top-[-5%] left-[-10%] w-[45%] h-[45%] bg-primary/15 rounded-full blur-[140px]" />
          <div className="absolute top-[20%] right-[-10%] w-[35%] h-[35%] bg-accent/15 rounded-full blur-[120px]" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <div className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-black uppercase tracking-[0.2em] mb-6">
              {badge}
            </div>
            <h1 className="text-4xl lg:text-6xl font-extrabold font-heading tracking-tight leading-[1.1] mb-6 text-balance">
              {title}
            </h1>
            <p className="text-lg lg:text-xl text-muted-foreground leading-relaxed font-medium">
              {subtitle}
            </p>
          </motion.div>

          {children}
        </div>
      </main>

      <Footer />
    </div>
  );
}
