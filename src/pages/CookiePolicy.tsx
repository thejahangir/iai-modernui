import LegalPageShell, { type LegalSection } from "../components/LegalPageShell";
import { Cookie } from "lucide-react";

const sections: LegalSection[] = [
  {
    id: "what-are-cookies",
    title: "What Are Cookies?",
    paragraphs: [
      "Cookies are small text files placed on your computer, mobile device, or browser when you visit a website. They store session identifiers, user preferences, and technical signals that help the platform recognize your browser and deliver a smooth experience.",
    ],
  },
  {
    id: "types-of-cookies",
    title: "Types of Cookies We Use",
    paragraphs: [
      "IamInterviewed uses cookies and similar browser storage technologies across the following categories:",
    ],
    bullets: [
      "Essential & Session Cookies: Required for core platform operations such as authenticating your login session, maintaining portal navigation state, and protecting forms against unauthorized requests.",
      "Functional & Preference Cookies: Remember interface choices such as selected dashboard filters, collapsed sidebar state, and preferred display settings.",
      "Analytics & Performance Cookies: Help us understand page traffic, diagnose errors, and improve load speed and interview scheduling flows across our website.",
    ],
  },
  {
    id: "third-party-technologies",
    title: "Third-Party Services & Embedded Tools",
    paragraphs: [
      "Certain integrated features—such as payment gateways used during interview booking or web font/analytics providers—may set their own cookies subject to their respective privacy and cookie policies.",
    ],
  },
  {
    id: "managing-cookies",
    title: "Managing Your Cookie Preferences",
    paragraphs: [
      "Most modern web browsers allow you to view, block, or delete cookies through browser settings. Please note that disabling essential cookies may prevent login sessions, interview booking workflows, or role dashboards from functioning properly.",
    ],
  },
  {
    id: "updates-contact",
    title: "Policy Updates & Contact",
    paragraphs: [
      "We may update this Cookie Policy from time to time to reflect changes in technology or applicable regulations. For questions about our use of cookies, contact info@iaminterviewed.com or write to #226, 10 M, 100 Ft Road, HRBR Layout, Block 1, Kalyan Nagar, Bangalore - 560 043. India.",
    ],
  },
];

export default function CookiePolicy() {
  return (
    <LegalPageShell
      badge="Legal"
      icon={Cookie}
      title="Cookie"
      titleHighlight="Policy"
      subtitle="How IamInterviewed uses cookies and similar technologies to keep sessions secure, remember preferences, and improve platform performance."
      lastUpdated="2026"
      sections={sections}
      currentPath="/cookie-policy"
    />
  );
}
