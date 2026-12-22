import LegalPageShell, { type LegalSection } from "../components/LegalPageShell";
import { FileText } from "lucide-react";

const sections: LegalSection[] = [
  {
    id: "acceptance",
    title: "Acceptance of Terms",
    paragraphs: [
      "These Terms of Service govern your access to and use of the IamInterviewed website, portals, and technical Interview-as-a-Service platform operated from Bengaluru, Karnataka, India.",
      "By registering an account, scheduling an interview, viewing candidate ratings, or otherwise using our services, you agree to be bound by these Terms.",
    ],
  },
  {
    id: "accounts-roles",
    title: "User Accounts & Platform Roles",
    paragraphs: [
      "Users must provide accurate, complete registration details and maintain the confidentiality of their account credentials. You are responsible for all activities conducted under your account across the applicable role:",
    ],
    bullets: [
      "Candidates: May register for free, upload accurate CVs, schedule evaluated interviews, and choose whether to accept and publish 0–5 skill ratings.",
      "Employers & Recruiters: May access pre-rated candidate profiles and structured assessment reports strictly for legitimate recruitment evaluation.",
      "Technical Interviewers: Must conduct fair, objective, unbiased technical assessments within their verified domain expertise and uphold strict confidentiality.",
    ],
  },
  {
    id: "interviews-fees",
    title: "Interview Scheduling, Ratings & Fees",
    paragraphs: [
      "Creating a basic candidate profile on IamInterviewed is free. Formal evaluated interviews require payment of the applicable interview fee prior to confirmation unless covered by an enterprise employer program.",
      "Verified candidate ratings remain valid for one (1) year from completion. Candidates may reschedule or retake interviews within platform guidelines to update or improve their ratings.",
    ],
  },
  {
    id: "acceptable-use",
    title: "Acceptable Use & Integrity",
    paragraphs: [
      "To preserve fairness and trust in objective technical evaluations, all users agree not to:",
    ],
    bullets: [
      "Impersonate another individual during registration or live technical interviews, or submit falsified credentials.",
      "Record, redistribute, scrape, or publicly republish proprietary assessment questions, candidate videos, or scorecards without authorization.",
      "Attempt to bypass platform security controls, disrupt scheduling infrastructure, or misuse candidate/interviewer contact details.",
    ],
  },
  {
    id: "intellectual-property",
    title: "Intellectual Property",
    paragraphs: [
      "All platform software, visual interfaces, evaluation rubrics, trademarks, logos, and content provided by IamInterviewed remain the exclusive property of IamInterviewed and its licensors.",
    ],
  },
  {
    id: "liability-governing-law",
    title: "Disclaimer, Liability & Governing Law",
    paragraphs: [
      "IamInterviewed provides structured technical evaluations and skill ratings to support hiring decisions; final employment, offer, and hiring decisions rest solely with the participating employers and candidates.",
      "These Terms are governed by the laws of India, with jurisdiction in the courts of Bengaluru, Karnataka. For questions regarding these Terms, contact info@iaminterviewed.com.",
    ],
  },
];

export default function TermsOfService() {
  return (
    <LegalPageShell
      badge="Legal"
      icon={FileText}
      title="Terms of"
      titleHighlight="Service"
      subtitle="The rules, responsibilities, and service terms governing your use of the IamInterviewed platform."
      lastUpdated="2026"
      sections={sections}
      currentPath="/terms-of-service"
    />
  );
}
