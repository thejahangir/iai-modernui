import { motion } from "motion/react";
import { useNavigate } from "react-router-dom";
import PublicPageLayout from "../components/PublicPageLayout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  ArrowRight,
  Award,
  Briefcase,
  CalendarClock,
  CheckCircle2,
  Globe2,
  Laptop,
  Mail,
  Sparkles,
  UserCheck,
} from "lucide-react";

const tracks = [
  {
    badge: "Expert Network",
    icon: Laptop,
    title: "Join as a Technical Interviewer",
    desc: "Are you an experienced software architect, engineering manager, or senior specialist? Partner with IamInterviewed to conduct structured technical assessments on your own schedule.",
    highlights: [
      "Flexible self-selected interview slots",
      "Evaluate candidates in your core technology stack",
      "Earn per completed technical assessment",
      "Help shape objective industry hiring standards",
    ],
    cta: "Apply as Interviewer",
    action: "/register",
    accent: "bg-amber-500/10 text-amber-600",
  },
  {
    badge: "Core Team • Bengaluru / Hybrid",
    icon: Briefcase,
    title: "Join Our Internal Team",
    desc: "We welcome proactive builders across talent operations, client success, account management, and product engineering to help scale our global Interview-as-a-Service platform.",
    highlights: [
      "Talent & Interview Operations Specialists",
      "Enterprise Account & Client Success Managers",
      "Full-Stack TypeScript & React Engineers",
      "7-Day Hiring Support & Quality Analysts",
    ],
    cta: "Send Your Resume",
    action: "/contact",
    accent: "bg-blue-500/10 text-blue-600",
  },
];

const culturePoints = [
  {
    icon: CalendarClock,
    title: "Flexible Engagement",
    desc: "Conduct expert interviews around your primary schedule or collaborate with our agile delivery teams.",
  },
  {
    icon: Globe2,
    title: "Global Reach",
    desc: "Work alongside enterprise clients, GCCs, and engineering leaders spanning four continents.",
  },
  {
    icon: Award,
    title: "Merit-First Impact",
    desc: "Every evaluation helps candidates get recognized for true capability rather than resume keywords.",
  },
];

const openAreas = [
  {
    title: "Senior Technical Interviewer (Panel)",
    team: "Expert Network",
    location: "Remote • Flexible",
    skills: "Java, .NET, React, Python, Cloud, SAP, Oracle",
  },
  {
    title: "Enterprise Account Manager",
    team: "Client Success",
    location: "Bengaluru / Hybrid",
    skills: "IT Staffing, GCC Hiring, Client Relations",
  },
  {
    title: "Technical Talent Coordinator",
    team: "Operations",
    location: "Bengaluru",
    skills: "Interview Scheduling, Candidate Experience, SLA Tracking",
  },
  {
    title: "Full-Stack Software Engineer",
    team: "Product & Engineering",
    location: "Bengaluru / Hybrid",
    skills: "React, TypeScript, Node.js, Cloud Architecture",
  },
];

export default function Careers() {
  const navigate = useNavigate();

  return (
    <PublicPageLayout
      badge="Careers"
      title={
        <>
          Shape the Future of{" "}
          <span className="text-primary">Technical Hiring</span>
        </>
      }
      subtitle="Whether you want to join our elite panel of technical interviewers or build the IamInterviewed platform alongside our Bengaluru team, explore ways to grow with us."
    >
      {/* Two Primary Career Tracks */}
      <div className="grid lg:grid-cols-2 gap-8 mb-20">
        {tracks.map((track, idx) => (
          <motion.div
            key={track.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="p-8 lg:p-10 rounded-[2.5rem] bg-white/60 backdrop-blur-xl border border-white/40 shadow-xl flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-4 mb-6">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${track.accent}`}>
                  <track.icon className="w-7 h-7" />
                </div>
                <Badge variant="outline" className="px-3 py-1 font-bold bg-white/70">
                  {track.badge}
                </Badge>
              </div>
              <h2 className="text-2xl lg:text-3xl font-extrabold font-heading mb-4">
                {track.title}
              </h2>
              <p className="text-muted-foreground leading-relaxed font-medium mb-6">
                {track.desc}
              </p>
              <ul className="space-y-3 mb-8">
                {track.highlights.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm font-bold text-foreground">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Button
              size="lg"
              onClick={() => navigate(track.action)}
              className="w-full sm:w-fit h-12 px-7 rounded-xl bg-primary hover:bg-primary/90 text-white font-bold shadow-lg shadow-primary/20"
            >
              {track.cta}
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </motion.div>
        ))}
      </div>

      {/* Why Join Us */}
      <div className="grid md:grid-cols-3 gap-8 mb-20">
        {culturePoints.map((point, idx) => (
          <motion.div
            key={point.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.08 }}
            className="p-8 rounded-[2rem] bg-white/50 backdrop-blur-md border border-white/40 shadow-lg"
          >
            <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-5">
              <point.icon className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold font-heading mb-2">{point.title}</h3>
            <p className="text-sm text-muted-foreground font-medium leading-relaxed">
              {point.desc}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Current Opportunities */}
      <section className="p-8 lg:p-12 rounded-[2.5rem] bg-white/60 backdrop-blur-xl border border-white/40 shadow-xl mb-16">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 text-primary text-xs font-black uppercase tracking-widest mb-2">
              <Sparkles className="w-4 h-4" />
              Opportunities
            </div>
            <h2 className="text-2xl lg:text-3xl font-extrabold font-heading">
              Areas We Actively Hire For
            </h2>
          </div>
          <a
            href="mailto:info@iaminterviewed.com?subject=Career%20Application%20-%20IamInterviewed"
            className="inline-flex items-center gap-2 text-sm font-bold text-primary hover:underline"
          >
            <Mail className="w-4 h-4" />
            info@iaminterviewed.com
          </a>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {openAreas.map((role) => (
            <div
              key={role.title}
              className="p-6 rounded-2xl bg-white/75 border border-border/50 shadow-sm flex flex-col justify-between gap-4 hover:border-primary/40 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-black uppercase tracking-wider text-primary">
                    {role.team}
                  </span>
                  <span className="text-xs font-semibold text-muted-foreground">
                    {role.location}
                  </span>
                </div>
                <h3 className="text-lg font-bold font-heading mb-2">{role.title}</h3>
                <p className="text-xs font-medium text-muted-foreground">
                  Focus: {role.skills}
                </p>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-border/40">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600">
                  <UserCheck className="w-3.5 h-3.5" />
                  Accepting Applications
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => navigate("/contact")}
                  className="rounded-lg font-bold"
                >
                  Apply Now
                </Button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </PublicPageLayout>
  );
}
