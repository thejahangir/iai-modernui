import { motion } from "motion/react";
import { useNavigate } from "react-router-dom";
import PublicPageLayout from "../components/PublicPageLayout";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowRight, HelpCircle } from "lucide-react";

type FaqItem = {
  question: string;
  answer: string;
};

const candidateFaqs: FaqItem[] = [
  {
    question: "Who can benefit from IamInterviewed?",
    answer:
      "IamInterviewed is built for candidates looking to showcase verified technical skills across stacks such as Java, .NET, SAP, Oracle, Python, Cloud, QA, and Project Management. While there is no minimum experience requirement to register, both experienced professionals and recent graduates use the platform to establish objective credibility with employers.",
  },
  {
    question: "How does IamInterviewed work?",
    answer:
      "Our expert panel conducts a structured technical interview to evaluate your practical knowledge and hands-on experience. Your assessment is graded objectively on a scale of 0 to 5, and once you accept your rating, your profile is shared with companies and recruiters actively hiring for your skill set.",
  },
  {
    question: "Can I register for free?",
    answer:
      "Yes. Registering on IamInterviewed and creating your basic profile is completely free. A fee applies only when you book a formal evaluated technical interview to earn a verified skill rating.",
  },
  {
    question: "How do I schedule an interview and get rated?",
    answer:
      "Register on the platform and complete your profile with your latest CV. Next, choose your preferred interview date, select an available expert interviewer online, and complete the interview fee payment. At your scheduled time, the assigned interviewer will connect with you for the evaluation.",
  },
  {
    question: "How will employers use my rating?",
    answer:
      "Once your interview is completed and the scorecard is updated, you will receive a notification. Log in to your account to review the feedback and formally accept the rating. Once accepted, your profile and 0–5 skill rating become visible to corporate employers and recruiters searching for your expertise.",
  },
  {
    question: "For how long is my interview rating valid?",
    answer:
      "Your verified interview rating remains valid for one year from the completion date, allowing employers and recruiters searching during that window to discover and review your profile.",
  },
  {
    question: "Can I retake my interview?",
    answer:
      "Yes. Candidates can reschedule or retake an interview within the active one-year validity window if they want to demonstrate updated skills or improve their rating.",
  },
];

const employerFaqs: FaqItem[] = [
  {
    question: "How does IamInterviewed accelerate our technical hiring?",
    answer:
      "IamInterviewed eliminates first-round technical screening bottlenecks by handling structured evaluations on your behalf—often delivering assessment reports in under 24 hours so your engineering and delivery teams only spend time on qualified candidates.",
  },
  {
    question: "What does it cost for employers to view pre-rated profiles?",
    answer:
      "Registered corporate employers and recruiters can search and view pre-rated candidate profiles and verified 0–5 skill scores for free, helping reduce recruitment overhead and bypass lengthy initial screening rounds.",
  },
  {
    question: "What technologies and hiring volumes do you support?",
    answer:
      "Our vetted global interviewer panel spans enterprise stacks (Java, .NET, SAP, Oracle), Cloud & DevOps, Data Science, Frontend/Full-Stack, QA, and leadership roles—supporting everything from individual startup hires to 10,000+ interview GCC scaling drives.",
  },
  {
    question: "How are data security and interview compliance handled?",
    answer:
      "Every step of the workflow—including interview recordings, evaluator notes, and report sharing—follows strict compliance and data security standards trusted by enterprise and FinTech organizations, backed by 7-day operational support.",
  },
];

const interviewerFaqs: FaqItem[] = [
  {
    question: "Who can join IamInterviewed as a technical interviewer?",
    answer:
      "Experienced IT professionals, technical leads, architects, and domain specialists with strong hands-on evaluation skills can apply to join our vetted interviewer community across global timezones.",
  },
  {
    question: "How does interview scheduling work for panel experts?",
    answer:
      "Interviewers manage their own availability directly on the platform, picking slots on weekdays or weekends that fit around their primary commitments while conducting structured technical assessments in their area of expertise.",
  },
];

function FaqAccordionList({ items }: { items: FaqItem[] }) {
  return (
    <Accordion defaultValue={[items[0]?.question]} className="space-y-4">
      {items.map((item) => (
        <AccordionItem
          key={item.question}
          value={item.question}
          className="rounded-2xl bg-white/70 backdrop-blur-md border border-white/60 px-6 py-2 shadow-sm not-last:border-b-0"
        >
          <AccordionTrigger className="text-base lg:text-lg font-bold font-heading text-foreground hover:no-underline hover:text-primary py-4">
            {item.question}
          </AccordionTrigger>
          <AccordionContent className="text-sm lg:text-base text-muted-foreground font-medium leading-relaxed pb-4">
            {item.answer}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}

export default function FAQ() {
  const navigate = useNavigate();

  return (
    <PublicPageLayout
      badge="Help Center"
      title={
        <>
          Frequently Asked <span className="text-primary">Questions</span>
        </>
      }
      subtitle="Everything you need to know about registering, scheduling technical interviews, 0–5 skill ratings, and hiring through IamInterviewed."
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl mx-auto"
      >
        <Tabs defaultValue="candidates" className="w-full">
          <div className="flex justify-center mb-10">
            <TabsList className="bg-white/60 backdrop-blur-md border border-white/50 p-1.5 h-14 rounded-2xl shadow-lg">
              <TabsTrigger
                value="candidates"
                className="rounded-xl px-6 sm:px-8 text-sm sm:text-base font-bold data-active:bg-primary data-active:text-white"
              >
                Candidates
              </TabsTrigger>
              <TabsTrigger
                value="employers"
                className="rounded-xl px-6 sm:px-8 text-sm sm:text-base font-bold data-active:bg-primary data-active:text-white"
              >
                Employers
              </TabsTrigger>
              <TabsTrigger
                value="interviewers"
                className="rounded-xl px-6 sm:px-8 text-sm sm:text-base font-bold data-active:bg-primary data-active:text-white"
              >
                Interviewers
              </TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="candidates">
            <FaqAccordionList items={candidateFaqs} />
          </TabsContent>
          <TabsContent value="employers">
            <FaqAccordionList items={employerFaqs} />
          </TabsContent>
          <TabsContent value="interviewers">
            <FaqAccordionList items={interviewerFaqs} />
          </TabsContent>
        </Tabs>

        {/* Still have questions CTA */}
        <div className="mt-16 p-8 lg:p-10 rounded-[2.5rem] bg-white/65 backdrop-blur-xl border border-white/50 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4 text-center sm:text-left">
            <div className="w-12 h-12 shrink-0 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mx-auto sm:mx-0">
              <HelpCircle className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-extrabold font-heading mb-1">
                Still have questions?
              </h2>
              <p className="text-sm text-muted-foreground font-medium">
                Reach out to our support team at info@iaminterviewed.com or send us an inquiry.
              </p>
            </div>
          </div>
          <Button
            onClick={() => navigate("/contact")}
            className="h-11 px-6 rounded-xl bg-primary hover:bg-primary/90 text-white font-bold shrink-0 shadow-lg shadow-primary/20"
          >
            Contact Us
            <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        </div>
      </motion.div>
    </PublicPageLayout>
  );
}
