import { type ElementType } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import PublicPageLayout from "./PublicPageLayout";
import { ArrowRight, Calendar, Mail, MapPin } from "lucide-react";

export type LegalSection = {
  id: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
};

type LegalPageShellProps = {
  badge: string;
  icon: ElementType;
  title: string;
  titleHighlight: string;
  subtitle: string;
  lastUpdated: string;
  sections: LegalSection[];
  currentPath: "/privacy-policy" | "/terms-of-service" | "/cookie-policy";
};

const legalLinks = [
  { label: "Privacy Policy", to: "/privacy-policy" },
  { label: "Terms of Service", to: "/terms-of-service" },
  { label: "Cookie Policy", to: "/cookie-policy" },
] as const;

/**
 * Shared legal document presentation shell for Privacy Policy, Terms of Service, and Cookie Policy.
 */
export default function LegalPageShell({
  badge,
  icon: Icon,
  title,
  titleHighlight,
  subtitle,
  lastUpdated,
  sections,
  currentPath,
}: LegalPageShellProps) {
  return (
    <PublicPageLayout
      badge={badge}
      title={
        <>
          {title} <span className="text-primary">{titleHighlight}</span>
        </>
      }
      subtitle={subtitle}
    >
      <div className="max-w-5xl mx-auto space-y-10">
        {/* Metadata Strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-6 rounded-[2rem] bg-white/65 backdrop-blur-xl border border-white/50 shadow-lg flex flex-wrap items-center justify-between gap-4 text-sm font-bold text-muted-foreground"
        >
          <div className="flex flex-wrap items-center gap-6">
            <span className="inline-flex items-center gap-2 text-foreground">
              <Icon className="w-4 h-4 text-primary" />
              {badge}
            </span>
            <span className="inline-flex items-center gap-2">
              <Calendar className="w-4 h-4 text-primary" />
              Last Updated: {lastUpdated}
            </span>
            <span className="inline-flex items-center gap-2">
              <MapPin className="w-4 h-4 text-primary" />
              Bengaluru, Karnataka, India
            </span>
          </div>

          <a
            href="mailto:info@iaminterviewed.com"
            className="inline-flex items-center gap-2 text-primary hover:underline"
          >
            <Mail className="w-4 h-4" />
            info@iaminterviewed.com
          </a>
        </motion.div>

        {/* Quick Navigation Index */}
        <div className="p-6 rounded-[2rem] bg-white/55 backdrop-blur-md border border-white/40 shadow-md">
          <div className="text-xs font-black uppercase tracking-[0.2em] text-muted-foreground mb-4">
            Contents
          </div>
          <div className="flex flex-wrap gap-2.5">
            {sections.map((section, idx) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className="px-3.5 py-1.5 rounded-xl bg-white/80 border border-border/50 text-xs font-bold text-foreground hover:border-primary/40 hover:text-primary transition-colors"
              >
                {idx + 1}. {section.title}
              </a>
            ))}
          </div>
        </div>

        {/* Policy Sections */}
        <div className="space-y-6">
          {sections.map((section, idx) => (
            <motion.section
              key={section.id}
              id={section.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: Math.min(idx * 0.04, 0.2) }}
              className="scroll-mt-28 p-8 lg:p-10 rounded-[2rem] bg-white/65 backdrop-blur-xl border border-white/50 shadow-lg"
            >
              <h2 className="text-xl lg:text-2xl font-extrabold font-heading mb-4 text-foreground">
                {idx + 1}. {section.title}
              </h2>
              <div className="space-y-3 text-sm lg:text-base text-muted-foreground font-medium leading-relaxed">
                {section.paragraphs.map((paragraph, pIdx) => (
                  <p key={pIdx}>{paragraph}</p>
                ))}
              </div>
              {section.bullets && section.bullets.length > 0 && (
                <ul className="mt-4 space-y-2.5 pl-5 list-disc text-sm lg:text-base text-muted-foreground font-medium leading-relaxed">
                  {section.bullets.map((bullet, bIdx) => (
                    <li key={bIdx}>{bullet}</li>
                  ))}
                </ul>
              )}
            </motion.section>
          ))}
        </div>

        {/* Related Policies & Contact */}
        <div className="p-8 rounded-[2rem] bg-white/60 backdrop-blur-xl border border-white/40 shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="flex flex-wrap gap-3">
            {legalLinks
              .filter((item) => item.to !== currentPath)
              .map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/80 border border-border/50 text-sm font-bold text-foreground hover:text-primary hover:border-primary/40 transition-colors"
                >
                  {item.label}
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              ))}
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:underline"
          >
            Questions? Contact Us
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </PublicPageLayout>
  );
}
