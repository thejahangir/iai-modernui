// Client testimonials, taken verbatim from https://iaminterviewed.com/testimonials
import avatarClient1 from "../assets/testimonials/avatar-client-1.png";
import avatarClient2 from "../assets/testimonials/avatar-client-2.png";
import avatarClient3 from "../assets/testimonials/avatar-client-3.png";
import avatarClient4 from "../assets/testimonials/avatar-client-4.png";
import avatarClient5 from "../assets/testimonials/avatar-client-5.png";
import avatarClient7 from "../assets/testimonials/avatar-client-7.png";
import avatarClient8 from "../assets/testimonials/avatar-client-8.png";
import avatarClient9 from "../assets/testimonials/avatar-client-9.png";
import avatarClient10 from "../assets/testimonials/avatar-client-10.png";
import avatarClient12 from "../assets/testimonials/avatar-client-12.png";
import avatarClient13 from "../assets/testimonials/avatar-client-13.png";
import avatarClient14 from "../assets/testimonials/avatar-client-14.png";
import avatarClient15 from "../assets/testimonials/avatar-client-15.png";
import avatarClient16 from "../assets/testimonials/avatar-client-16.png";

export type ClientTestimonial = {
  id: number;
  viewpoint: string;
  title: string;
  desc: string;
  who: string;
  company: string;
  avatar: string;
};

export const clientTestimonials: ClientTestimonial[] = [
  {
    id: 1,
    viewpoint: "Customer Voice",
    title: "Hiring accelerated with structured precision",
    desc: "IamInterviewed completely changed the pace at which we hire. What used to take weeks is now done in just a few days — without compromising quality. Their structured approach and lightning-fast turnaround have made hiring one of our strengths.",
    who: "CEO",
    company: "SaaS Startup",
    avatar: avatarClient1,
  },
  {
    id: 2,
    viewpoint: "Customer Voice",
    title: "Consistency and scalability redefined",
    desc: "The consistency they deliver at scale is unmatched. Even when we doubled our hiring load, their team maintained speed, accuracy, and professionalism. It’s rare to find a partner that can scale capacity without losing quality.",
    who: "Chief People Officer",
    company: "Technology Consulting Firm",
    avatar: avatarClient2,
  },
  {
    id: 3,
    viewpoint: "Customer Voice",
    title: "Weekend support that sets them apart",
    desc: "Their weekend support has been a real differentiator for us. We’ve been able to maintain hiring momentum even during tight delivery phases. IamInterviewed’s responsiveness and flexibility make them an indispensable partner.",
    who: "Head of Talent Acquisition",
    company: "IT Services Company",
    avatar: avatarClient3,
  },
  {
    id: 4,
    viewpoint: "Customer Voice",
    title: "Faster, data-driven decisions with confidence",
    desc: "The turnaround time is exceptional, and every report is crisp, detailed, and actionable. We make faster, data-driven hiring decisions with complete confidence. Their process is fast, structured, and consistently reliable.",
    who: "TA Manager",
    company: "Product Engineering Company",
    avatar: avatarClient4,
  },
  {
    id: 5,
    viewpoint: "Customer Voice",
    title: "Flawless large-scale interview management",
    desc: "Their capacity to manage large-scale interview drives is incredible. From hundreds of interviews to back-to-back rounds, they never miss a deadline. It’s efficient and scalable working in perfect sync.",
    who: "Delivery Manager",
    company: "Global Software Technology Firm",
    avatar: avatarClient5,
  },
  {
    id: 6,
    viewpoint: "Customer Voice",
    title: "High-quality interviews with real-world insight",
    desc: "The quality of their interviews truly stands out. They evaluate real-world skills with precision and clarity, not just theoretical knowledge. The insights we get have significantly improved our final-round conversion rates.",
    who: "Director of Engineering",
    company: "PaaS Product Company",
    avatar: avatarClient7,
  },
  {
    id: 7,
    viewpoint: "Customer Voice",
    title: "Efficiency and morale improved dramatically",
    desc: "Our engineers used to spend hours conducting interviews, leading to burnout. IamInterviewed took that burden off completely — now hiring runs faster, and our teams are more productive. They’ve improved both efficiency and morale.",
    who: "Business Partner",
    company: "Global Professional Services Firm",
    avatar: avatarClient8,
  },
  {
    id: 8,
    viewpoint: "Customer Voice",
    title: "A gold standard for data security",
    desc: "Data security was our biggest concern, and IamInterviewed has set a gold standard for it. Every process — from interview recording to report sharing — is fully compliant and secure. We trust them completely with our information.",
    who: "CTO",
    company: "FinTech Organization",
    avatar: avatarClient9,
  },
  {
    id: 9,
    viewpoint: "Customer Voice",
    title: "Reliable 7-day hiring support",
    desc: "Their 7-day support ensures our hiring never stops. Whether it’s weekday or weekend, we get the same level of professionalism and precision. It’s helped us keep up with aggressive project timelines effortlessly.",
    who: "TA Lead",
    company: "Global Optical and Digital Solutions Company",
    avatar: avatarClient10,
  },
  {
    id: 10,
    viewpoint: "Customer Voice",
    title: "Speed, structure, and fairness combined",
    desc: "IamInterviewed brings together speed, structure, and fairness like no other. Their interviews are objective, their reports insightful, and their delivery incredibly consistent. We’ve elevated both the pace and quality of our hiring decisions.",
    who: "VP of Engineering",
    company: "Product Development Company",
    avatar: avatarClient12,
  },
  {
    id: 11,
    viewpoint: "Customer Voice",
    title: "Massive hiring drive handled flawlessly",
    desc: "We had an urgent hiring goal with over 3,000 candidates to interview in a very short time. IamInterviewed handled the entire process with remarkable speed, structure, and consistency — delivering high-quality assessments for every candidate. Thanks to their efficiency, we were able to onboard 150 exceptional hires right on schedule.",
    who: "AVP Talent Acquisition",
    company: "IT Services MNC",
    avatar: avatarClient13,
  },
  {
    id: 12,
    viewpoint: "Customer Voice",
    title: "Seamless scaling with quality intact",
    desc: "In just four months, we scaled up our engineering team by 120 people with IamInterviewed’s support. Their ability to manage high interview volumes without compromising quality is exceptional. Every candidate was evaluated thoroughly, and their speed made an otherwise stressful ramp-up effortless.",
    who: "Global Director of Talent Acquisition",
    company: "Global Media and Audience Measurement Company",
    avatar: avatarClient14,
  },
  {
    id: 13,
    viewpoint: "Customer Voice",
    title: "Speed, quality, and success under pressure",
    desc: "With 500 profiles to manage and 50 urgent roles to fill in just two months, we needed speed without losing quality. IamInterviewed delivered both – conducting 350 high-quality interviews with remarkable turnaround time and helping us shortlist 80 top candidates. Their partnership made the process effortless and even earned me a promotion.",
    who: "Recruiter",
    company: "IT Services MNC",
    avatar: avatarClient15,
  },
  {
    id: 14,
    viewpoint: "Customer Voice",
    title: "Trusted long-term partner for consistent delivery",
    desc: "With ongoing month-on-month hiring targets, managing technical interviews had become a real challenge. Partnering with IamInterviewed changed that completely. They’ve become our go-to partner without a second thought — consistently delivering quality interviews, on time and at scale. The trust they’ve built with our team is immense; they truly operate as an extension of our own hiring function.",
    who: "Associate Director HR",
    company: "IT Services and Consulting",
    avatar: avatarClient16,
  },
  {
    id: 15,
    viewpoint: "Customer Voice",
    title: "Flawless execution at global scale",
    desc: "We’ve been working with IamInterviewed for years, and their consistency has always stood out. When one of our largest clients began setting up a Global Capability Center (GCC) to build a 3,000-member tech team within a short span of time, we knew IamInterviewed was the way to go. With complete confidence, we worked closely together, and their ability to maintain speed, quality, and accuracy at such scale was truly exceptional. Thanks to their support, we completed over 12,000 structured technical interviews from over 15,000 profiles, achieving every monthly hiring goal without compromise. This achievement earned appreciation from our client’s leadership and recognition from our CEO.",
    who: "Executive Talent Partner",
    company: "Global Staffing Organization",
    avatar: avatarClient1,
  },
  {
    id: 16,
    viewpoint: "Customer Voice",
    title: "Reliable and trusted partner in hiring",
    desc: "As part of the procurement team, I initially connected IamInterviewed with our internal recruitment function to support an urgent requirement. Since then, there’s been no looking back — the feedback from our hiring teams has been consistently positive. Their reliability, speed, and professionalism have made them one of our most trusted and valued partners.",
    who: "Head of Procurement",
    company: "Business Consulting and Services",
    avatar: avatarClient2,
  },
];
