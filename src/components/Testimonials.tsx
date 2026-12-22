import { useCallback, useEffect, useState, type KeyboardEvent } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight, BadgeCheck, Pause, Play, Quote, Star } from "lucide-react";
import { cn } from "@/lib/utils";
import avatar1 from "../assets/testimonials/avatar-client-1.png";
import avatar2 from "../assets/testimonials/avatar-client-2.png";
import avatar3 from "../assets/testimonials/avatar-client-3.png";
import avatar4 from "../assets/testimonials/avatar-client-4.png";
import avatar5 from "../assets/testimonials/avatar-client-5.png";

type Testimonial = {
  title: string;
  company: string;
  content: string;
  avatar: string;
};

// Content taken verbatim from the live site (iaminterviewed.com)
const testimonials: Testimonial[] = [
  {
    title: "CEO",
    company: "SaaS Startup",
    content:
      "IamInterviewed completely changed the pace at which we hire. What used to take weeks is now done in just a few days — without compromising quality. Their structured approach and lightning-fast turnaround have made hiring one of our strengths.",
    avatar: avatar1,
  },
  {
    title: "Director of Engineering",
    company: "PaaS Product Company",
    content:
      "The quality of their interviews truly stands out. They evaluate real-world skills with precision and clarity, not just theoretical knowledge. The insights we get have significantly improved our final-round conversion rates.",
    avatar: avatar2,
  },
  {
    title: "CTO",
    company: "FinTech Organization",
    content:
      "Data security was our biggest concern, and IamInterviewed has set a gold standard for it. Every process — from interview recording to report sharing — is fully compliant and secure. We trust them completely with our information.",
    avatar: avatar3,
  },
  {
    title: "TA Lead",
    company: "Global optical and digital solutions company",
    content:
      "Their 7-day support ensures our hiring never stops. Whether it’s weekday or weekend, we get the same level of professionalism and precision. It’s helped us keep up with aggressive project timelines effortlessly.",
    avatar: avatar4,
  },
  {
    title: "Executive Talent Partner",
    company: "Global staffing Organization",
    content:
      "We’ve been working with IamInterviewed for years, and their consistency has always stood out. When one of our largest clients began setting up a Global Capability Center (GCC) to build a 3,000-member tech team within a short span of time, we knew IamInterviewed was the way to go. With complete confidence, we worked closely together, and their ability to maintain speed, quality, and accuracy at such scale was truly exceptional. Thanks to their support, we completed over 12,000 structured Technical interviews from over 15,000 profiles, achieving every monthly hiring goals without compromise. This achievement earned appreciation from our client’s leadership and also recognition from our CEO.",
    avatar: avatar5,
  },
];

// Longer quotes stay on screen longer (~4 words per second, minimum 6s)
const slideDuration = (text: string) => Math.max(6000, text.split(/\s+/).length * 250);
const TICK_MS = 50;

const Testimonials = () => {
  const reduceMotion = useReducedMotion();
  const [[index, direction], setSlide] = useState<[number, number]>([0, 0]);
  const [progress, setProgress] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isPlaying, setIsPlaying] = useState(!reduceMotion);

  const total = testimonials.length;
  const current = testimonials[index];
  const paused = !isPlaying || isHovered;
  const duration = slideDuration(current.content);
  const isLong = current.content.length > 320;

  const goTo = useCallback(
    (next: number, dir?: number) => {
      const target = (next + total) % total;
      setSlide(([prev]) => [target, dir ?? (target > prev ? 1 : -1)]);
      setProgress(0);
    },
    [total]
  );

  const next = useCallback(() => goTo(index + 1, 1), [goTo, index]);
  const prev = useCallback(() => goTo(index - 1, -1), [goTo, index]);

  // Autoplay with a visible progress bar; pauses on hover or when stopped
  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setProgress((p) => p + (TICK_MS / duration) * 100);
    }, TICK_MS);
    return () => clearInterval(timer);
  }, [paused, duration]);

  useEffect(() => {
    if (progress >= 100) next();
  }, [progress, next]);

  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") next();
    if (e.key === "ArrowLeft") prev();
  };

  const variants = {
    enter: (dir: number) => ({ opacity: 0, x: dir >= 0 ? 60 : -60, filter: "blur(6px)" }),
    center: { opacity: 1, x: 0, filter: "blur(0px)" },
    exit: (dir: number) => ({ opacity: 0, x: dir >= 0 ? -60 : 60, filter: "blur(6px)" }),
  };

  return (
    <section
      className="py-24 relative overflow-hidden"
      aria-roledescription="carousel"
      aria-label="Testimonials"
    >
      {/* Background decoration */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] -z-10" />
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[500px] h-[500px] bg-accent/10 rounded-full blur-[120px] -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: heading, rating, controls */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 text-center lg:text-left"
          >
            <div className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-bold mb-6 uppercase tracking-widest">
              TESTIMONIALS
            </div>
            <h2 className="text-4xl lg:text-5xl font-extrabold font-heading mb-6 tracking-tight">
              What People Say
            </h2>
            <p className="text-xl text-muted-foreground max-w-xl mx-auto lg:mx-0 leading-relaxed mb-10">
              Don't just take our word for it. Hear from the companies and professionals who use IamInterviewed every day.
            </p>

            {/* Avatar strip (acts as navigation) */}
            <div className="flex items-center justify-center lg:justify-start gap-3 mb-10" role="tablist" aria-label="Choose a testimonial">
              {testimonials.map((t, i) => {
                const active = i === index;
                return (
                  <button
                    key={t.title}
                    role="tab"
                    aria-selected={active}
                    aria-label={`Show testimonial from ${t.title}, ${t.company}`}
                    onClick={() => goTo(i)}
                    className={cn(
                      "relative rounded-full transition-all duration-300 focus:outline-none focus-visible:ring-4 focus-visible:ring-primary/30",
                      active ? "scale-110" : "opacity-50 grayscale hover:opacity-100 hover:grayscale-0"
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="testimonial-avatar-ring"
                        className="absolute -inset-1 rounded-full bg-gradient-to-tr from-primary to-accent"
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                      />
                    )}
                    <Avatar className="w-12 h-12 border-2 border-white relative z-10 shadow-md">
                      <AvatarImage src={t.avatar} alt="" />
                      <AvatarFallback className="bg-primary/10 text-primary font-bold">{t.title[0]}</AvatarFallback>
                    </Avatar>
                  </button>
                );
              })}
            </div>

            {/* Controls */}
            <div className="flex items-center justify-center lg:justify-start gap-3">
              <button
                onClick={prev}
                aria-label="Previous testimonial"
                className="w-12 h-12 rounded-full bg-white border border-border/50 shadow-sm flex items-center justify-center text-foreground hover:bg-primary hover:text-white hover:border-primary hover:shadow-lg hover:shadow-primary/20 transition-all active:scale-95"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <button
                onClick={next}
                aria-label="Next testimonial"
                className="w-12 h-12 rounded-full bg-primary text-white shadow-lg shadow-primary/20 flex items-center justify-center hover:bg-primary/90 transition-all active:scale-95"
              >
                <ArrowRight className="w-5 h-5" />
              </button>
              <button
                onClick={() => setIsPlaying((p) => !p)}
                aria-label={isPlaying ? "Pause autoplay" : "Start autoplay"}
                className="w-12 h-12 rounded-full flex items-center justify-center text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors"
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              </button>
              <span className="ml-2 text-sm font-bold text-muted-foreground tabular-nums">
                <span className="text-foreground">{String(index + 1).padStart(2, "0")}</span>
                {" / "}
                {String(total).padStart(2, "0")}
              </span>
            </div>

            {/* More testimonials */}
            <Link
              to="/testimonials"
              className="group mt-8 inline-flex items-center gap-2 px-5 h-11 rounded-xl bg-primary/10 text-primary text-sm font-bold border border-primary/20 hover:bg-primary hover:text-white hover:shadow-lg hover:shadow-primary/20 transition-all"
            >
              More Testimonials
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </motion.div>

          {/* Right: slide deck */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-7 relative"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onFocus={() => setIsHovered(true)}
            onBlur={() => setIsHovered(false)}
            onKeyDown={handleKeyDown}
            tabIndex={0}
          >
            {/* Stacked cards behind for depth */}
            <div className="absolute inset-x-8 -bottom-4 top-4 bg-white/40 border border-white/40 rounded-[2.5rem] -z-10 rotate-[2deg]" />
            <div className="absolute inset-x-4 -bottom-2 top-2 bg-white/60 border border-white/40 rounded-[2.5rem] -z-10 -rotate-[1deg]" />

            <div className="relative bg-white/80 backdrop-blur-2xl rounded-[2.5rem] border border-white/50 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.12)] overflow-hidden">
              <Quote className="absolute -top-4 -right-4 w-40 h-40 text-primary/5 rotate-12 pointer-events-none" />

              <div className="relative min-h-[420px] sm:min-h-[380px]" aria-live={paused ? "polite" : "off"}>
                <AnimatePresence initial={false} custom={direction} mode="wait">
                  <motion.div
                    key={index}
                    custom={direction}
                    variants={variants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    drag="x"
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.2}
                    onDragEnd={(_, info) => {
                      if (info.offset.x < -80) next();
                      else if (info.offset.x > 80) prev();
                    }}
                    className="p-8 sm:p-12 flex flex-col gap-8 cursor-grab active:cursor-grabbing select-none"
                    role="group"
                    aria-roledescription="slide"
                    aria-label={`${index + 1} of ${total}`}
                  >
                    {/* Top row: quote icon, tag, stars */}
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center shadow-lg shadow-primary/20">
                          <Quote className="w-5 h-5 text-white fill-white" />
                        </div>
                        <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest bg-primary/10 text-primary">
                          Client
                        </span>
                      </div>
                      <div className="flex gap-1" aria-label="Rated 5 out of 5">
                        {[1, 2, 3, 4, 5].map((i) => (
                          <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                        ))}
                      </div>
                    </div>

                    {/* Quote */}
                    <blockquote className={cn(
                      "font-medium font-heading leading-relaxed text-foreground/90 tracking-tight",
                      isLong ? "text-base sm:text-lg" : "text-xl sm:text-2xl"
                    )}>
                      “{current.content}”
                    </blockquote>

                    {/* Author + client badge */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pt-6 border-t border-border/50 mt-auto">
                      <div className="flex items-center gap-4">
                        <div className="relative">
                          <div className="absolute -inset-1 bg-gradient-to-tr from-primary to-accent rounded-full blur-[2px] opacity-60" />
                          <Avatar className="w-14 h-14 border-2 border-white relative z-10 shadow-lg">
                            <AvatarImage src={current.avatar} alt={current.title} draggable={false} />
                            <AvatarFallback className="bg-primary/10 text-primary font-bold">{current.title[0]}</AvatarFallback>
                          </Avatar>
                        </div>
                        <div>
                          <h4 className="font-black text-lg tracking-tight">{current.title}</h4>
                          <p className="text-sm text-muted-foreground font-semibold">{current.company}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-accent">
                        <BadgeCheck className="w-4 h-4" />
                        IamInterviewed Client
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Segmented progress bar */}
              <div className="flex gap-2 px-8 sm:px-12 pb-8">
                {testimonials.map((t, i) => (
                  <button
                    key={t.title}
                    onClick={() => goTo(i)}
                    aria-label={`Go to testimonial ${i + 1}`}
                    className="relative flex-1 h-1.5 rounded-full bg-border/70 overflow-hidden"
                  >
                    <span
                      className="absolute inset-y-0 left-0 bg-primary rounded-full"
                      style={{
                        width: i < index ? "100%" : i === index ? `${Math.min(progress, 100)}%` : "0%",
                        transition: i === index && progress > 0 ? `width ${TICK_MS}ms linear` : "none",
                      }}
                    />
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
