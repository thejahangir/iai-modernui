import { motion } from "motion/react";
import { useNavigate } from "react-router-dom";
import PublicPageLayout from "../components/PublicPageLayout";
import { Button } from "@/components/ui/button";
import { ChevronRight, MessageSquareQuote, Quote, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { clientTestimonials, type ClientTestimonial } from "../data/testimonials";

// The large-scale GCC story gets the spotlight; the figures below are quoted from it
const SPOTLIGHT_ID = 15;
const spotlightFacts = [
  { value: "12,000+", label: "Structured technical interviews" },
  { value: "15,000+", label: "Profiles evaluated" },
  { value: "3,000", label: "Member tech team built for a GCC" },
];

const spotlight = clientTestimonials.find((t) => t.id === SPOTLIGHT_ID)!;
const others = clientTestimonials.filter((t) => t.id !== SPOTLIGHT_ID);

function Author({ t, inverted = false }: { t: ClientTestimonial; inverted?: boolean }) {
  return (
    <div className="flex items-center gap-4">
      <div className="relative shrink-0">
        <div className="absolute -inset-1 bg-gradient-to-tr from-primary to-accent rounded-full blur-[2px] opacity-50" />
        <img
          src={t.avatar}
          alt={t.who}
          loading="lazy"
          className="relative z-10 w-12 h-12 rounded-full border-2 border-white bg-white object-cover shadow-md"
        />
      </div>
      <div className="min-w-0">
        <div className={cn("font-black tracking-tight", inverted ? "text-white" : "text-foreground")}>{t.who}</div>
        {t.company && (
          <div className={cn("text-sm font-semibold", inverted ? "text-white/75" : "text-muted-foreground")}>
            {t.company}
          </div>
        )}
      </div>
    </div>
  );
}

export default function TestimonialsPage() {
  const navigate = useNavigate();

  return (
    <PublicPageLayout
      badge="Testimonials"
      title={
        <>
          Trusted by <span className="text-primary">Leading Organizations</span>
        </>
      }
      subtitle="Discover how leading organizations trust IAmInterviewed to streamline candidate assessments and strengthen their hiring pipelines."
    >
      {/* Spotlight story */}
      <motion.section
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative p-8 lg:p-14 rounded-[2.5rem] bg-white/60 backdrop-blur-xl border border-white/40 shadow-xl mb-20 overflow-hidden"
      >
        <Quote className="absolute -top-6 -right-6 w-56 h-56 text-primary/5 rotate-12 pointer-events-none" />

        <div className="relative grid lg:grid-cols-5 gap-12 items-center">
          <div className="lg:col-span-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-black uppercase tracking-widest mb-5">
              <Sparkles className="w-3.5 h-3.5" />
              Spotlight Story
            </div>
            <h2 className="text-3xl lg:text-4xl font-extrabold font-heading tracking-tight mb-6">
              {spotlight.title}
            </h2>
            <blockquote className="text-muted-foreground leading-relaxed font-medium mb-8">
              “{spotlight.desc}”
            </blockquote>
            <Author t={spotlight} />
          </div>

          <div className="lg:col-span-2 space-y-4">
            {spotlightFacts.map((fact, idx) => (
              <motion.div
                key={fact.label}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.15 + idx * 0.1 }}
                className={cn(
                  "p-6 rounded-2xl border shadow-sm",
                  idx === 0
                    ? "bg-primary text-white border-primary shadow-lg shadow-primary/20"
                    : "bg-white/70 border-white/60"
                )}
              >
                <div
                  className={cn(
                    "text-3xl lg:text-4xl font-black font-heading tracking-tight",
                    idx === 0 ? "text-white" : "text-primary"
                  )}
                >
                  {fact.value}
                </div>
                <div className={cn("text-sm font-bold mt-1", idx === 0 ? "text-white/85" : "text-muted-foreground")}>
                  {fact.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* All testimonials (masonry) */}
      <section className="mb-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-extrabold font-heading tracking-tight mb-4">
            What Our Clients Say
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto font-medium">
            Why organizations rely on IAmInterviewed as their premier solution for technical interviews.
          </p>
        </div>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 [column-fill:_balance]">
          {others.map((t, idx) => {
            const inverted = idx % 5 === 2;
            return (
              <motion.article
                key={t.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: (idx % 3) * 0.08 }}
                className={cn(
                  "break-inside-avoid mb-6 p-7 rounded-[2rem] border shadow-md flex flex-col gap-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl",
                  inverted
                    ? "bg-primary text-white border-primary shadow-primary/20"
                    : "bg-white/60 backdrop-blur-md border-white/40 hover:border-primary/20"
                )}
              >
                <div className="flex items-center justify-between gap-3">
                  <span
                    className={cn(
                      "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-black uppercase tracking-wider",
                      inverted ? "bg-white/15 text-white" : "bg-primary/10 text-primary"
                    )}
                  >
                    <MessageSquareQuote className="w-3.5 h-3.5" />
                    {t.viewpoint}
                  </span>
                  <Quote className={cn("w-7 h-7", inverted ? "text-white/30" : "text-primary/15")} />
                </div>

                <h3 className={cn("text-xl font-bold font-heading leading-snug", inverted ? "text-white" : "text-foreground")}>
                  {t.title}
                </h3>

                <p className={cn("text-sm leading-relaxed font-medium", inverted ? "text-white/85" : "text-muted-foreground")}>
                  “{t.desc}”
                </p>

                <div className={cn("pt-5 border-t", inverted ? "border-white/20" : "border-border/50")}>
                  <Author t={t} inverted={inverted} />
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* Bottom CTA */}
      <div className="rounded-[2.5rem] bg-primary p-10 lg:p-16 text-center text-white shadow-xl">
        <h2 className="text-3xl lg:text-4xl font-extrabold font-heading mb-4">
          Ready to Experience Expert-Led Hiring?
        </h2>
        <p className="text-white/85 max-w-2xl mx-auto mb-8 font-medium">
          Join the organizations that trust IamInterviewed to hire faster, with structured and objective technical interviews.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Button
            size="lg"
            onClick={() => navigate("/register")}
            className="h-13 px-8 bg-white text-primary hover:bg-white/90 font-bold text-base"
          >
            Get Started
            <ChevronRight className="ml-1.5 w-5 h-5" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            onClick={() => navigate("/contact")}
            className="h-13 px-8 border-2 border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white font-bold text-base"
          >
            Contact Us
          </Button>
        </div>
      </div>
    </PublicPageLayout>
  );
}
