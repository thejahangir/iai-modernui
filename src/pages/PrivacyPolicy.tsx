import LegalPageShell, { type LegalSection } from "../components/LegalPageShell";
import { ShieldCheck } from "lucide-react";

const sections: LegalSection[] = [
  {
    id: "overview",
    title: "Overview & Scope",
    paragraphs: [
      "This Privacy Policy describes how IamInterviewed (operated from Bengaluru, Karnataka, India) collects, uses, stores, and discloses Personal Data when you access our website, register an account, schedule or conduct technical interviews, or use our Interview-as-a-Service platform.",
      "By using the platform, you agree to the collection and use of information in accordance with this Privacy Policy.",
    ],
  },
  {
    id: "data-collected",
    title: "Information We Collect",
    paragraphs: [
      "Depending on whether you engage with IamInterviewed as a Candidate, Corporate Employer/Recruiter, or Technical Interviewer, we may collect:",
    ],
    bullets: [
      "Account & Identity Details: Name, email address, phone number, organization name, role, and login credentials.",
      "Candidate & Assessment Information: Resumes/CVs, technical skill stacks, work experience, interview schedules, recordings, evaluator feedback, and verified 0–5 skill ratings.",
      "Payment & Transaction Records: Billing details and payment confirmations processed for scheduled interviews or enterprise services.",
      "Usage & Technical Data: IP address, browser type, device details, session timestamps, and cookies used to operate and secure the service.",
    ],
  },
  {
    id: "how-we-use",
    title: "How We Use Personal Data",
    paragraphs: [
      "IamInterviewed uses collected information strictly to operate, deliver, and improve our technical evaluation and recruitment workflows:",
    ],
    bullets: [
      "To create and manage user accounts across candidate, interviewer, employer, and administrative portals.",
      "To match candidates with qualified domain experts, schedule technical interviews, and deliver structured assessment reports.",
      "To publish candidate-accepted skill ratings to verified corporate employers and recruiters searching for matching skills.",
      "To communicate schedule notifications, rating updates, support responses, and essential service notices.",
      "To maintain platform security, prevent fraud, audit evaluation quality, and comply with applicable legal obligations.",
    ],
  },
  {
    id: "sharing-disclosure",
    title: "Sharing & Disclosure of Information",
    paragraphs: [
      "Candidate profiles, interview scorecards, and verified ratings are shared with corporate employers and recruiters only in accordance with platform workflows—specifically once a candidate logs in and formally accepts their rating or applies to an organization's hiring workflow.",
      "We do not sell Personal Data to third parties. Information may be shared with trusted infrastructure, payment, and communication service providers under confidentiality obligations, or when required by applicable law in Karnataka, India.",
    ],
  },
  {
    id: "retention-security",
    title: "Data Retention & Security",
    paragraphs: [
      "We retain Personal Data only for as long as necessary to fulfill the purposes outlined in this policy, support active rating validity periods (such as the 1-year candidate rating window), and satisfy legal or compliance obligations.",
      "IamInterviewed applies administrative, technical, and organizational safeguards—including access controls and encrypted transport—to protect interview recordings, resumes, and assessment reports from unauthorized access.",
    ],
  },
  {
    id: "your-rights",
    title: "Your Choices & Contact",
    paragraphs: [
      "You may update your profile details directly inside your dashboard, choose whether to accept and publish an interview rating, or request access, correction, or deletion of your Personal Data.",
      "For privacy requests or questions, contact us at info@iaminterviewed.com or write to #226, 10 M, 100 Ft Road, HRBR Layout, Block 1, Kalyan Nagar, Bangalore - 560 043. India.",
    ],
  },
];

export default function PrivacyPolicy() {
  return (
    <LegalPageShell
      badge="Legal"
      icon={ShieldCheck}
      title="Privacy"
      titleHighlight="Policy"
      subtitle="How IamInterviewed collects, uses, safeguards, and shares information across candidates, employers, and expert interviewers."
      lastUpdated="2026"
      sections={sections}
      currentPath="/privacy-policy"
    />
  );
}
