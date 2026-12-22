import { useMemo, useState } from "react";
import { motion } from "motion/react";
import { useNavigate } from "react-router-dom";
import PublicPageLayout from "../components/PublicPageLayout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  ArrowRight,
  BookOpen,
  Calendar,
  Clock,
  Search,
  Sparkles,
  X,
} from "lucide-react";

type Article = {
  id: string;
  category: "Hiring Insights" | "Candidate Guides" | "Case Studies" | "Company News";
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  featured?: boolean;
  body: string[];
};

const articles: Article[] = [
  {
    id: "gcc-12000-interviews",
    category: "Case Studies",
    title: "Scaling a 3,000-Member GCC Team: 12,000+ Structured Interviews Without Compromise",
    excerpt:
      "How an enterprise staffing partner used IamInterviewed's on-demand technical panel to assess over 15,000 profiles and hit aggressive monthly hiring targets.",
    date: "Platform Case Study",
    readTime: "4 min read",
    featured: true,
    body: [
      "When setting up a large-scale Global Capability Center (GCC), internal engineering teams quickly become bottlenecked by first-round technical screenings. Traditional ad-hoc interviews lead to inconsistent scoring and multi-week delays.",
      "By partnering with IamInterviewed, the staffing organization completed over 12,000 structured technical interviews across 15,000+ candidate profiles while maintaining strict evaluation consistency and fast turnaround.",
      "Every candidate received an objective 0–5 skill breakdown across core technical and communication areas, empowering hiring managers to focus final rounds on pre-vetted, high-fit talent.",
    ],
  },
  {
    id: "objective-0-5-rating",
    category: "Hiring Insights",
    title: "Why Objective 0–5 Skill Ratings Outperform Unstructured Resume Screening",
    excerpt:
      "Moving beyond keyword-stuffed resumes with standardized rubrics, hands-on technical questioning, and comparative scorecards.",
    date: "Hiring Best Practices",
    readTime: "5 min read",
    body: [
      "Resumes tell you where a candidate worked, not what they can actually build or debug under real-world conditions. Unstructured phone screens often introduce bias and vary wildly between interviewers.",
      "IamInterviewed's 0–5 rating framework evaluates both theoretical clarity and practical implementation experience across Java, .NET, Cloud, Data Science, SAP, Oracle, and modern web stacks.",
      "With verified ratings valid for one full year, employers can shortlist with confidence and cut overall time-to-hire by more than half.",
    ],
  },
  {
    id: "candidate-guide-interview",
    category: "Candidate Guides",
    title: "How to Prepare for Your Technical Evaluation on IamInterviewed",
    excerpt:
      "A step-by-step guide for job seekers and recent graduates: registering your CV, choosing an expert slot, accepting your rating, and getting noticed.",
    date: "Candidate Guide",
    readTime: "3 min read",
    body: [
      "Registering and building your profile on IamInterviewed is completely free. Once your latest CV is uploaded, you can pick a convenient date and select a domain expert aligned with your target skill stack.",
      "During the structured interview, focus on explaining your problem-solving approach clearly alongside hands-on project experience. After the session, you will receive a detailed rating breakdown.",
      "Remember to log in and formally accept your rating—once accepted, your pre-vetted profile becomes searchable by corporate employers and recruiters for a full year, and you can retake or reschedule within that window to improve your score.",
    ],
  },
  {
    id: "seven-day-support-security",
    category: "Company News",
    title: "7-Day Interview Operations & Compliant Data Security Standards",
    excerpt:
      "How round-the-week scheduling and secure interview recording workflows keep enterprise hiring moving without sacrificing compliance.",
    date: "Platform Update",
    readTime: "3 min read",
    body: [
      "Modern recruitment teams operate across global timezones and tight project timelines. Weekday-only screening slows down offer velocity and risks losing top candidates.",
      "IamInterviewed provides 7-day support so candidates and hiring managers can schedule assessments on weekdays or weekends with the same level of rigor.",
      "Every step—from candidate scheduling to interview recording and report sharing—is handled under strict data security and compliance practices trusted by FinTech and enterprise organizations.",
    ],
  },
  {
    id: "reduce-engineering-burnout",
    category: "Hiring Insights",
    title: "Saving Engineering Hours: The True ROI of Interview-as-a-Service",
    excerpt:
      "Calculate the hidden cost of pulling senior developers out of sprint delivery for repetitive initial technical rounds.",
    date: "Engineering Leadership",
    readTime: "4 min read",
    body: [
      "Every hour a senior engineer spends conducting early-stage screening interviews is an hour taken away from architecture, code reviews, and product delivery.",
      "Outsourcing preliminary evaluations to vetted industry specialists preserves engineering focus while giving hiring managers detailed, comparable assessment insights in under 24 hours.",
      "Teams using IamInterviewed consistently report higher final-round conversion rates and lower overall cost-per-hire.",
    ],
  },
];

const categories = [
  "All",
  "Hiring Insights",
  "Candidate Guides",
  "Case Studies",
  "Company News",
] as const;

export default function BlogNews() {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeArticle, setActiveArticle] = useState<Article | null>(null);

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return articles.filter((article) => {
      const matchesCategory =
        selectedCategory === "All" || article.category === selectedCategory;
      const matchesSearch =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const featured = articles.find((a) => a.featured);

  return (
    <PublicPageLayout
      badge="Blog & News"
      title={
        <>
          Insights, Hiring Trends &amp;{" "}
          <span className="text-primary">Platform Stories</span>
        </>
      }
      subtitle="Explore technical hiring playbooks, candidate preparation guides, enterprise case studies, and updates from the IamInterviewed ecosystem."
    >
      {/* Featured Story */}
      {featured && selectedCategory === "All" && !searchQuery.trim() && (
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-8 lg:p-12 rounded-[2.5rem] bg-white/70 backdrop-blur-xl border border-white/50 shadow-xl mb-14"
        >
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <Badge className="bg-primary text-white font-bold px-3 py-1">
              <Sparkles className="w-3.5 h-3.5 mr-1.5" />
              Featured Story
            </Badge>
            <Badge variant="outline" className="font-bold bg-white/70">
              {featured.category}
            </Badge>
            <span className="text-xs font-bold text-muted-foreground flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" />
              {featured.readTime}
            </span>
          </div>
          <h2 className="text-2xl lg:text-4xl font-extrabold font-heading tracking-tight mb-4">
            {featured.title}
          </h2>
          <p className="text-muted-foreground text-base lg:text-lg leading-relaxed font-medium max-w-3xl mb-6">
            {featured.excerpt}
          </p>
          <Button
            onClick={() => setActiveArticle(featured)}
            className="h-11 px-6 rounded-xl bg-primary hover:bg-primary/90 text-white font-bold shadow-lg shadow-primary/20"
          >
            Read Full Story
            <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        </motion.section>
      )}

      {/* Filters & Search */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-10">
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${
                selectedCategory === cat
                  ? "bg-primary text-white shadow-md shadow-primary/20"
                  : "bg-white/60 text-muted-foreground hover:bg-white hover:text-foreground border border-white/50"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-80">
          <Search className="w-4 h-4 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2" />
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search articles & guides..."
            className="pl-10 h-11 rounded-xl bg-white/70 border-white/50"
          />
        </div>
      </div>

      {/* Articles Grid */}
      {filteredArticles.length === 0 ? (
        <div className="p-12 rounded-[2rem] bg-white/60 border border-white/40 text-center">
          <BookOpen className="w-10 h-10 text-primary mx-auto mb-3 opacity-70" />
          <h3 className="text-xl font-bold font-heading mb-2">No matching articles</h3>
          <p className="text-sm text-muted-foreground mb-5">
            Try clearing your search or switching to another category.
          </p>
          <Button
            variant="outline"
            onClick={() => {
              setSelectedCategory("All");
              setSearchQuery("");
            }}
          >
            Reset Filters
          </Button>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7 mb-16">
          {filteredArticles.map((article, idx) => (
            <motion.article
              key={article.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.06 }}
              onClick={() => setActiveArticle(article)}
              className="p-7 rounded-[2rem] bg-white/60 backdrop-blur-md border border-white/40 shadow-lg hover:shadow-xl hover:border-primary/30 transition-all cursor-pointer flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <Badge variant="outline" className="font-bold bg-white/80 text-primary border-primary/20">
                    {article.category}
                  </Badge>
                  <span className="text-xs font-semibold text-muted-foreground flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {article.readTime}
                  </span>
                </div>
                <h3 className="text-xl font-bold font-heading mb-3 group-hover:text-primary transition-colors leading-snug">
                  {article.title}
                </h3>
                <p className="text-sm text-muted-foreground font-medium leading-relaxed mb-6">
                  {article.excerpt}
                </p>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-border/40 text-xs font-bold">
                <span className="text-muted-foreground flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" />
                  {article.date}
                </span>
                <span className="text-primary inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  Read More
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      )}

      {/* Article Reader Modal */}
      {activeArticle && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveArticle(null)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="max-w-2xl w-full max-h-[85vh] overflow-y-auto rounded-[2rem] bg-white p-8 lg:p-10 shadow-2xl border border-border/40"
          >
            <div className="flex items-start justify-between gap-4 mb-5">
              <div className="flex flex-wrap items-center gap-2">
                <Badge className="bg-primary/10 text-primary font-bold">
                  {activeArticle.category}
                </Badge>
                <span className="text-xs font-semibold text-muted-foreground">
                  {activeArticle.date} • {activeArticle.readTime}
                </span>
              </div>
              <button
                onClick={() => setActiveArticle(null)}
                aria-label="Close article"
                className="w-9 h-9 rounded-xl bg-secondary hover:bg-secondary/80 flex items-center justify-center text-foreground"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <h2 className="text-2xl lg:text-3xl font-extrabold font-heading mb-6 leading-tight">
              {activeArticle.title}
            </h2>

            <div className="space-y-4 text-muted-foreground font-medium leading-relaxed mb-8">
              {activeArticle.body.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="pt-6 border-t border-border/50 flex flex-wrap items-center justify-between gap-4">
              <span className="text-sm font-bold text-foreground">
                Want to learn how this applies to your team?
              </span>
              <Button
                onClick={() => {
                  setActiveArticle(null);
                  navigate("/contact");
                }}
                className="rounded-xl bg-primary text-white font-bold"
              >
                Talk to Our Team
              </Button>
            </div>
          </motion.div>
        </div>
      )}
    </PublicPageLayout>
  );
}
