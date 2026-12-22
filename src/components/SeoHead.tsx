import { useEffect } from "react";
import { useLocation } from "react-router-dom";

type RouteSeo = {
  title: string;
  description: string;
  robots?: string;
};

const BASE_URL = "https://iaminterviewed.com";

const DEFAULT_SEO: RouteSeo = {
  title: "IamInterviewed | On-Demand Technical Interviews & Talent Assessment",
  description:
    "Technical interviews on demand with vetted industry experts. Accelerate tech hiring, get objective 0-5 skill ratings, and connect top talent with leading companies.",
  robots: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
};

const ROUTE_SEO_MAP: Record<string, RouteSeo> = {
  "/": DEFAULT_SEO,
  "/about": {
    title: "About Us | IamInterviewed",
    description:
      "Learn how IamInterviewed accelerates technical hiring across 4 continents with 380,000+ expert-led interviews and objective 0-5 skill ratings.",
  },
  "/testimonials": {
    title: "Client Testimonials & Case Studies | IamInterviewed",
    description:
      "Read how CEOs, CTOs, and talent leaders scale technical hiring faster with IamInterviewed's structured expert interviews.",
  },
  "/careers": {
    title: "Careers & Expert Interviewer Panel | IamInterviewed",
    description:
      "Join IamInterviewed as a vetted technical interviewer or explore corporate and engineering opportunities in Bengaluru.",
  },
  "/blog": {
    title: "Blog & News | IamInterviewed",
    description:
      "Explore technical hiring insights, GCC case studies, candidate interview preparation guides, and IamInterviewed platform updates.",
  },
  "/faq": {
    title: "Frequently Asked Questions (FAQ) | IamInterviewed",
    description:
      "Find answers about registering, interview scheduling, 0-5 skill ratings, 1-year validity, retakes, and hiring on IamInterviewed.",
  },
  "/contact": {
    title: "Contact Us | IamInterviewed",
    description:
      "Reach IamInterviewed's Bengaluru headquarters or send an inquiry for enterprise hiring, candidate support, or interviewer onboarding.",
  },
  "/privacy-policy": {
    title: "Privacy Policy | IamInterviewed",
    description:
      "Read how IamInterviewed collects, uses, safeguards, and shares personal data across candidates, employers, and interviewers.",
  },
  "/terms-of-service": {
    title: "Terms of Service | IamInterviewed",
    description:
      "Review the terms and conditions governing accounts, interview scheduling, verified ratings, and acceptable use on IamInterviewed.",
  },
  "/cookie-policy": {
    title: "Cookie Policy | IamInterviewed",
    description:
      "Understand how IamInterviewed uses essential, functional, and analytics cookies to operate and improve the platform.",
  },
  "/login": {
    title: "Login | IamInterviewed",
    description: "Sign in to your IamInterviewed candidate, interviewer, client, or recruiter portal.",
    robots: "noindex, nofollow",
  },
  "/register": {
    title: "Register | IamInterviewed",
    description: "Create your IamInterviewed account to schedule technical interviews or hire pre-vetted talent.",
    robots: "noindex, nofollow",
  },
  "/forgot-password": {
    title: "Reset Password | IamInterviewed",
    description: "Reset your IamInterviewed account password.",
    robots: "noindex, nofollow",
  },
};

function upsertMeta(attr: "name" | "property", key: string, content: string) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function upsertCanonical(href: string) {
  let link = document.head.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement("link");
    link.setAttribute("rel", "canonical");
    document.head.appendChild(link);
  }
  link.setAttribute("href", href);
}

/**
 * Synchronizes document title, canonical URL, Open Graph, Twitter, and robots meta tags per route.
 */
export default function SeoHead() {
  const { pathname } = useLocation();

  useEffect(() => {
    const isDashboard = pathname.startsWith("/dashboard");
    const seo = isDashboard
      ? {
          title: "Dashboard | IamInterviewed",
          description: DEFAULT_SEO.description,
          robots: "noindex, nofollow",
        }
      : ROUTE_SEO_MAP[pathname] ?? DEFAULT_SEO;

    const canonicalUrl = `${BASE_URL}${pathname === "/" ? "/" : pathname}`;
    const robots = seo.robots ?? DEFAULT_SEO.robots!;

    document.title = seo.title;
    upsertCanonical(canonicalUrl);
    upsertMeta("name", "title", seo.title);
    upsertMeta("name", "description", seo.description);
    upsertMeta("name", "robots", robots);

    upsertMeta("property", "og:url", canonicalUrl);
    upsertMeta("property", "og:title", seo.title);
    upsertMeta("property", "og:description", seo.description);

    upsertMeta("name", "twitter:url", canonicalUrl);
    upsertMeta("name", "twitter:title", seo.title);
    upsertMeta("name", "twitter:description", seo.description);
  }, [pathname]);

  return null;
}
