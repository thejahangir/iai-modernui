import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ChevronRight, Play, Users, ShieldCheck, Zap, CheckCircle2, Building2, X } from "lucide-react";
import { cn } from "@/lib/utils";
import demoVideo from "../assets/video/IamInterviewed_30s.mp4";

const Hero = () => {
  const [showDemoModal, setShowDemoModal] = useState(false);

  useEffect(() => {
    if (!showDemoModal) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setShowDemoModal(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [showDemoModal]);

  return (
    <>
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary/20 rounded-full blur-[140px] animate-pulse-slow" />
        <div className="absolute bottom-[10%] right-[-10%] w-[40%] h-[40%] bg-accent/20 rounded-full blur-[120px] animate-bounce-slow" />
        <div className="absolute top-[30%] right-[10%] w-[20%] h-[20%] bg-info/10 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Badge variant="secondary" className="mb-6 px-4 py-1.5 text-sm font-medium bg-primary/5 text-primary border-primary/10">
              <Zap className="w-3.5 h-3.5 mr-2 fill-primary" />
              The Future of Technical Hiring
            </Badge>
            
            <h1 className="text-4xl lg:text-6xl font-extrabold tracking-tight font-heading leading-[1.1] mb-6 text-balance">
              Technical  <span className="text-primary">Interviews</span> <br />
              On  <span className="text-primary">Demand</span> <br />
              <span className="text-3xl lg:text-5xl text-muted-foreground">With Experts.</span>
            </h1>
            
            <p className="text-xl text-muted-foreground mb-10 max-w-xl leading-relaxed">
              Leverage expert-led, structured interviews to find top talent in half the time. 
              Fair, objective, and data-driven hiring decisions start here.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="h-14 px-8 text-lg bg-primary hover:bg-primary/90 text-white font-bold shadow-xl shadow-primary/20">
                Register Now
                <ChevronRight className="ml-2 w-5 h-5" />
              </Button>
              <Button size="lg" variant="outline" onClick={() => setShowDemoModal(true)} className="h-14 px-8 text-lg border-2 font-bold">
                <Play className="mr-2 w-5 h-5 fill-current" />
                Watch Demo
              </Button>
            </div>

            {/* Trust Signals */}
            <div className="mt-12 pt-12 border-t border-border/50">
              <p className="text-sm font-semibold text-muted-foreground uppercase tracking-widest mb-8">Trusted by industry leaders</p>
              <div className="flex flex-wrap items-center gap-x-12 gap-y-8 opacity-40 grayscale hover:grayscale-0 transition-all duration-700">
                <div className="flex items-center group cursor-default">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center mr-3 group-hover:bg-primary/20 transition-colors">
                    <Zap className="w-5 h-5 text-primary" />
                  </div>
                  <span className="font-black text-xl tracking-tight text-foreground/80">GLOBALTECH</span>
                </div>
                <div className="flex items-center group cursor-default">
                  <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center mr-3 group-hover:bg-accent/20 transition-colors">
                    <ShieldCheck className="w-5 h-5 text-accent" />
                  </div>
                  <span className="font-black text-xl tracking-tight text-foreground/80">FINRA</span>
                </div>
                <div className="flex items-center group cursor-default">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center mr-3 group-hover:bg-primary/20 transition-colors">
                    <Users className="w-5 h-5 text-primary" />
                  </div>
                  <span className="font-black text-xl tracking-tight text-foreground/80">TCS</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            whileHover={{ y: -5, transition: { duration: 0.2 } }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative perspective-1000"
          >
            <div className="relative z-10 bg-white/80 backdrop-blur-2xl rounded-[2.5rem] p-8 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] border border-white/50 min-h-[420px] flex flex-col overflow-hidden">
              <div className="flex items-center justify-between mb-8 border-b border-border/20 h-16 bg-primary/5 -mx-8 -mt-8 px-8 backdrop-blur-md">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-[#FF5F56] opacity-90 shadow-sm" />
                  <div className="w-3 h-3 rounded-full bg-[#FFBD2E] opacity-90 shadow-sm" />
                  <div className="w-3 h-3 rounded-full bg-[#27C93F] opacity-90 shadow-sm" />
                </div>
                <div className="absolute left-1/2 -translate-x-1/2">
                  <span className="text-xs font-bold text-foreground/60 tracking-tight">IAmInterviewed / Platform Stats</span>
                </div>
                <div className="w-12" /> {/* Spacer to balance dots */}
              </div>

              {/* Dashboard Content */}
              <div className="flex-grow flex flex-col">
                {/* Featured Stat (full width) */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="relative rounded-2xl bg-white border-2 border-primary shadow-lg ring-4 ring-primary/5 p-6 flex items-center justify-between gap-6 overflow-hidden cursor-default"
                >
                  <div className="absolute top-0 right-0 w-40 h-40 bg-primary/5 rounded-bl-full pointer-events-none" />
                  <div className="relative min-w-0">
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-9 h-9 rounded-full bg-emerald-500 flex items-center justify-center text-white shadow-sm shrink-0">
                        <CheckCircle2 className="w-4 h-4" />
                      </div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">Completed Interviews</span>
                    </div>
                    <h4 className="text-4xl sm:text-5xl font-black font-heading tracking-tight text-foreground">
                      5,80,000<span className="text-primary">+</span>
                    </h4>
                  </div>

                  {/* Decorative growth bars */}
                  <div className="relative hidden sm:flex items-end gap-1.5 h-20 shrink-0">
                    {[30, 42, 38, 55, 62, 70, 85, 100].map((h, i) => (
                      <motion.div
                        key={i}
                        initial={{ height: 0 }}
                        animate={{ height: `${h}%` }}
                        transition={{ delay: 0.6 + i * 0.06, duration: 0.5 }}
                        className={cn("w-3 rounded-t-md", i === 7 ? "bg-primary" : "bg-primary/20")}
                      />
                    ))}
                  </div>
                </motion.div>

                {/* Secondary Stats (two columns) */}
                <div className="grid grid-cols-2 gap-4 mt-4">
                  {[
                    { label: "Companies Registered", value: "370", icon: Building2, color: "bg-amber-500", tint: "bg-amber-500/10" },
                    { label: "Interviewers", value: "3,200", icon: Users, color: "bg-indigo-500", tint: "bg-indigo-500/10" },
                  ].map((stat, i) => (
                    <motion.div
                      key={stat.label}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 + i * 0.1 }}
                      className="relative rounded-2xl bg-secondary/40 hover:bg-secondary/60 hover:-translate-y-1 transition-all duration-300 p-5 overflow-hidden cursor-default"
                    >
                      <div className={cn("absolute -bottom-6 -right-6 w-20 h-20 rounded-full pointer-events-none", stat.tint)} />
                      <div className={cn("relative w-10 h-10 rounded-full flex items-center justify-center text-white shadow-sm mb-4", stat.color)}>
                        <stat.icon className="w-5 h-5" />
                      </div>
                      <h4 className="relative text-3xl font-black font-heading tracking-tight text-foreground">
                        {stat.value}<span className="text-primary">+</span>
                      </h4>
                      <p className="relative text-[11px] font-bold uppercase tracking-wider text-muted-foreground mt-1">
                        {stat.label}
                      </p>
                    </motion.div>
                  ))}
                </div>

                {/* Bottom Summary */}
                <div className="mt-auto pt-6 border-t border-border/40">
                  <div className="flex items-center gap-2 text-[10px]">
                    <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="font-bold text-muted-foreground">Trusted by companies and experts across the industry</span>
                  </div>
                </div>
              </div>



            </div>

            {/* Floating Badge */}
            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 1.2 }}
              className="absolute -top-6 -right-6 bg-accent p-4 rounded-2xl shadow-xl shadow-accent/20 z-20"
            >
              <p className="text-sm font-medium text-white">+82% Faster Placement</p>
            </motion.div>

            {/* Decorative Shapes */}
            <div className="absolute -top-12 -right-12 w-48 h-48 bg-accent/30 rounded-full blur-3xl -z-10 animate-pulse-slow" />
            <div className="absolute -bottom-12 -left-12 w-64 h-64 bg-primary/30 rounded-full blur-[100px] -z-10 animate-bounce-slow" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-info/5 rounded-full blur-3xl -z-10" />
          </motion.div>
        </div>
      </div>
    </section>

      <AnimatePresence>
        {showDemoModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowDemoModal(false)}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label="IamInterviewed Platform Demo Video"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl rounded-[2rem] bg-white/95 backdrop-blur-xl border border-white/50 shadow-2xl overflow-hidden p-4 sm:p-6"
            >
              <div className="flex items-center justify-between gap-4 pb-4 px-1">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                    <Play className="w-4 h-4 fill-current" />
                  </div>
                  <h3 className="text-base sm:text-lg font-extrabold font-heading text-foreground">
                    IamInterviewed Platform Demo
                  </h3>
                </div>
                <button
                  onClick={() => setShowDemoModal(false)}
                  aria-label="Close demo video"
                  className="w-9 h-9 rounded-xl bg-secondary hover:bg-secondary/80 flex items-center justify-center text-foreground transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <video
                src={demoVideo}
                controls
                autoPlay
                playsInline
                className="w-full aspect-video rounded-2xl bg-black"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Hero;
