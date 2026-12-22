import { motion } from "motion/react";
import { useNavigate } from "react-router-dom";
import PublicPageLayout from "../components/PublicPageLayout";
import { Button } from "@/components/ui/button";
import {
  Award,
  Building2,
  CheckCircle2,
  ChevronRight,
  Clock,
  Globe2,
  Layers,
  ShieldCheck,
  Target,
  Users,
} from "lucide-react";

const stats = [
  { value: "380,000+", label: "Technical Interviews Conducted" },
  { value: "4 Continents", label: "Global Delivery Footprint" },
  { value: "0–5 Scale", label: "Objective Skill Grading" },
  { value: "< 24 Hrs", label: "Rapid Screening Turnaround" },
];

const pillars = [
  {
    icon: Target,
    title: "Our Mission",
    desc: "To bridge the gap between companies and technical talent by conducting structured, unbiased evaluations that help employers hire faster and empower candidates to prove real-world proficiency.",
    color: "bg-blue-500/10 text-blue-600",
  },
  {
    icon: Clock,
    title: "Speed Without Compromise",
    desc: "Eliminate scheduling bottlenecks and engineering burnout. Our expert panel absorbs preliminary technical screening so internal delivery and hiring teams focus only on final-fit conversations.",
    color: "bg-emerald-500/10 text-emerald-600",
  },
  {
    icon: ShieldCheck,
    title: "Verified & Compliant",
    desc: "Every interview follows standardized rubrics with secure recordings, structured scorecards, and candidate-approved ratings valid for one full year.",
    color: "bg-purple-500/10 text-purple-600",
  },
];

const milestones = [
  {
    year: "2015–2016",
    title: "Foundation & Vision",
    desc: "Conceptualized in Bengaluru by Co-Founder & CEO Ramakrishna RL and Co-Founder Rajanikanth Goteti to solve inconsistent, slow technical screening across IT organizations.",
  },
  {
    year: "2017",
    title: "Official Platform Launch",
    desc: "Launched IamInterviewed as a unified Interview-as-a-Service platform alongside Antern Technologies, onboarding corporate employers and seasoned industry evaluators.",
  },
  {
    year: "Growth & Recognition",
    title: "Ecosystem Partnerships",
    desc: "Recognized under Startup India and associated with the Bangalore Chamber of Industry and Commerce (BCIC), expanding enterprise adoption across hundreds of companies.",
  },
  {
    year: "Today",
    title: "Global Scale Across 4 Continents",
    desc: "Surpassed 380,000+ technical interviews across Java, .NET, SAP, Oracle, Cloud, Data Science, and full-stack domains, serving enterprise GCCs, startups, and job seekers.",
  },
];

const techStacks = [
  "Java & Spring",
  ".NET & C#",
  "SAP & ERP",
  "Oracle & Databases",
  "Cloud & DevOps",
  "Python & Data Science",
  "Frontend & React",
  "QA & Automation",
  "Project Management",
];

export default function AboutUs() {
  const navigate = useNavigate();

  return (
    <PublicPageLayout
      badge="About IamInterviewed"
      title={
        <>
          Bridging Talent &amp; Opportunity Through{" "}
          <span className="text-primary">Expert Interviews</span>
        </>
      }
      subtitle="Headquartered in Bengaluru, India, IamInterviewed is an on-demand Interview-as-a-Service platform that simplifies technical hiring for companies and helps professionals stand out with verified skill ratings."
    >
      {/* Stats Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
        {stats.map((stat, idx) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.08 }}
            className="p-8 rounded-[2rem] bg-white/60 backdrop-blur-xl border border-white/40 shadow-lg text-center"
          >
            <div className="text-3xl lg:text-4xl font-black font-heading text-primary mb-2 tracking-tight">
              {stat.value}
            </div>
            <div className="text-sm font-bold text-muted-foreground">
              {stat.label}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Who We Are */}
      <motion.section
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="p-8 lg:p-14 rounded-[2.5rem] bg-white/60 backdrop-blur-xl border border-white/40 shadow-xl mb-20"
      >
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-black uppercase tracking-widest mb-5">
              <Building2 className="w-3.5 h-3.5" />
              Who We Are
            </div>
            <h2 className="text-3xl lg:text-4xl font-extrabold font-heading tracking-tight mb-6">
              A Unified Platform Built for Objective Technical Evaluation
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-5 font-medium">
              Rather than acting as a passive resume aggregator, IamInterviewed connects job seekers and hiring organizations with seasoned corporate leaders and domain practitioners who conduct structured, hands-on technical interviews.
            </p>
            <p className="text-muted-foreground leading-relaxed font-medium">
              Each candidate is graded objectively on a 0 to 5 scale across core technical and communication skills. Companies gain immediate access to pre-vetted talent, while candidates earn portable, credible ratings that open doors to leading employers.
            </p>
          </div>

          <div className="space-y-4">
            {[
              {
                icon: Users,
                heading: "For Employers & GCCs",
                text: "Cut screening overhead, reduce hiring costs, and view pre-rated candidate profiles for free.",
              },
              {
                icon: Award,
                heading: "For Candidates",
                text: "Get evaluated by industry experts, receive actionable feedback, and showcase accepted ratings valid for one year.",
              },
              {
                icon: Globe2,
                heading: "For Interviewers",
                text: "Join a global community of vetted professionals conducting structured assessments across timezones.",
              },
            ].map((item) => (
              <div
                key={item.heading}
                className="flex items-start gap-4 p-5 rounded-2xl bg-white/70 border border-white/60 shadow-sm"
              >
                <div className="w-11 h-11 shrink-0 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                  <item.icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold font-heading text-lg mb-1">{item.heading}</h3>
                  <p className="text-sm text-muted-foreground font-medium leading-relaxed">
                    {item.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Core Pillars */}
      <div className="grid md:grid-cols-3 gap-8 mb-20">
        {pillars.map((pillar, idx) => (
          <motion.div
            key={pillar.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="p-8 rounded-[2rem] bg-white/50 backdrop-blur-md border border-white/40 shadow-lg"
          >
            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 ${pillar.color}`}>
              <pillar.icon className="w-7 h-7" />
            </div>
            <h3 className="text-2xl font-bold font-heading mb-3">{pillar.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed font-medium">
              {pillar.desc}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Journey Timeline */}
      <section className="mb-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-extrabold font-heading tracking-tight mb-4">
            Our Journey &amp; Milestones
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto font-medium">
            From a focused vision in Bengaluru to a global technical evaluation network spanning four continents.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {milestones.map((item, idx) => (
            <motion.div
              key={item.year}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08 }}
              className="p-7 rounded-[2rem] bg-white/60 backdrop-blur-md border border-white/40 shadow-md flex flex-col"
            >
              <span className="inline-block w-fit px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-black uppercase tracking-wider mb-4">
                {item.year}
              </span>
              <h3 className="text-xl font-bold font-heading mb-3">{item.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed font-medium">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Skills & Technologies */}
      <section className="p-8 lg:p-12 rounded-[2.5rem] bg-white/60 backdrop-blur-xl border border-white/40 shadow-lg mb-20">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 text-primary text-xs font-black uppercase tracking-widest mb-3">
              <Layers className="w-4 h-4" />
              Domain Coverage
            </div>
            <h2 className="text-2xl lg:text-3xl font-extrabold font-heading mb-3">
              Technical Stacks We Evaluate
            </h2>
            <p className="text-sm text-muted-foreground font-medium leading-relaxed">
              Our vetted interviewer panels span enterprise software, cloud infrastructure, ERP systems, data engineering, and technical leadership roles.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 lg:max-w-xl">
            {techStacks.map((stack) => (
              <span
                key={stack}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/80 border border-border/50 text-sm font-bold text-foreground shadow-sm"
              >
                <CheckCircle2 className="w-4 h-4 text-accent" />
                {stack}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <div className="rounded-[2.5rem] bg-primary p-10 lg:p-16 text-center text-white shadow-xl">
        <h2 className="text-3xl lg:text-4xl font-extrabold font-heading mb-4">
          Ready to Experience Expert-Led Hiring?
        </h2>
        <p className="text-white/85 max-w-2xl mx-auto mb-8 font-medium">
          Whether you are scaling an engineering team or showcasing your technical skills, get started with IamInterviewed today.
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
