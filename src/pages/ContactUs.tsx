import { useState, type FormEvent } from "react";
import { motion } from "motion/react";
import PublicPageLayout from "../components/PublicPageLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  CheckCircle2,
  Clock,
  Linkedin,
  Mail,
  MapPin,
  Send,
  ShieldCheck,
} from "lucide-react";

type ContactFormState = {
  name: string;
  email: string;
  company: string;
  inquiryType: string;
  message: string;
};

const initialForm: ContactFormState = {
  name: "",
  email: "",
  company: "",
  inquiryType: "Employer / Hiring",
  message: "",
};

const inquiryTypes = [
  "Employer / Hiring",
  "Candidate Support",
  "Join as Interviewer",
  "Enterprise Partnership",
  "General Inquiry",
];

export default function ContactUs() {
  const [form, setForm] = useState<ContactFormState>(initialForm);
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormState, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (field: keyof ContactFormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: Partial<Record<keyof ContactFormState, string>> = {};

    if (!form.name.trim()) nextErrors.name = "Full name is required.";
    if (!form.email.trim()) {
      nextErrors.email = "Email address is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!form.message.trim()) {
      nextErrors.message = "Please enter your message or inquiry details.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setSubmitted(true);
  };

  return (
    <PublicPageLayout
      badge="Contact Us"
      title={
        <>
          Get in <span className="text-primary">Touch</span>
        </>
      }
      subtitle="Have questions about technical interviews, enterprise hiring plans, or joining our expert interviewer panel? Reach out to our team."
    >
      <div className="grid lg:grid-cols-5 gap-8 items-start">
        {/* Left: Office & Contact Info */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-2 space-y-6"
        >
          <div className="p-8 rounded-[2.5rem] bg-white/60 backdrop-blur-xl border border-white/40 shadow-xl space-y-7">
            <h2 className="text-2xl font-extrabold font-heading">
              Corporate Headquarters
            </h2>

            <div className="flex items-start gap-4">
              <div className="w-11 h-11 shrink-0 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xs font-black uppercase tracking-widest text-muted-foreground mb-1.5">
                  Office Address
                </h3>
                <p className="text-sm font-bold leading-relaxed text-foreground">
                  #226, 10 M,<br />
                  100 Ft Road, HRBR Layout,<br />
                  Block 1, Kalyan Nagar,<br />
                  Bangalore - 560 043. India.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-11 h-11 shrink-0 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xs font-black uppercase tracking-widest text-muted-foreground mb-1.5">
                  Email Support
                </h3>
                <div className="space-y-1">
                  <a
                    href="mailto:info@iaminterviewed.com"
                    className="block text-sm font-bold text-primary hover:underline"
                  >
                    info@iaminterviewed.com
                  </a>
                  <a
                    href="mailto:hello@iaminterviewed.com"
                    className="block text-sm font-bold text-foreground hover:text-primary transition-colors"
                  >
                    hello@iaminterviewed.com
                  </a>
                </div>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-11 h-11 shrink-0 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xs font-black uppercase tracking-widest text-muted-foreground mb-1.5">
                  Operations
                </h3>
                <p className="text-sm font-bold text-foreground">
                  7-Day Interview &amp; Hiring Support
                </p>
                <p className="text-xs font-medium text-muted-foreground mt-0.5">
                  Serving employers, candidates, and interviewers across 4 continents.
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-border/50 flex items-center justify-between">
              <span className="text-xs font-black uppercase tracking-wider text-muted-foreground">
                Connect Online
              </span>
              <a
                href="https://www.linkedin.com/in/iaminterviewed/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-primary/10 text-primary text-xs font-bold hover:bg-primary hover:text-white transition-colors"
              >
                <Linkedin className="w-4 h-4" />
                LinkedIn
              </a>
            </div>
          </div>

          <div className="p-6 rounded-[2rem] bg-white/50 backdrop-blur-md border border-white/40 shadow-md flex items-center gap-4">
            <div className="w-11 h-11 shrink-0 rounded-xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <p className="text-xs font-semibold text-muted-foreground leading-relaxed">
              Need help with a scheduled interview? Log in to your portal for real-time schedule status and rating notifications.
            </p>
          </div>
        </motion.div>

        {/* Right: Contact Form */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-3 p-8 lg:p-10 rounded-[2.5rem] bg-white/70 backdrop-blur-xl border border-white/50 shadow-xl"
        >
          {submitted ? (
            <div className="py-12 text-center max-w-md mx-auto">
              <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h2 className="text-2xl lg:text-3xl font-extrabold font-heading mb-3">
                Message Received
              </h2>
              <p className="text-muted-foreground font-medium leading-relaxed mb-8">
                Thank you, <span className="text-foreground font-bold">{form.name}</span>. Our team will review your {form.inquiryType.toLowerCase()} inquiry and get back to you at{" "}
                <span className="text-foreground font-bold">{form.email}</span>.
              </p>
              <Button
                onClick={() => {
                  setForm(initialForm);
                  setSubmitted(false);
                }}
                variant="outline"
                className="rounded-xl font-bold px-6 h-11"
              >
                Send Another Message
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              <div>
                <h2 className="text-2xl font-extrabold font-heading mb-1">
                  Send Us a Message
                </h2>
                <p className="text-sm text-muted-foreground font-medium">
                  Fill out the form below and a specialist will respond promptly.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <Label htmlFor="contact-name" className="font-bold">
                    Full Name <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="contact-name"
                    value={form.name}
                    onChange={(e) => handleChange("name", e.target.value)}
                    placeholder="Your full name"
                    className="h-11 rounded-xl bg-white/80"
                  />
                  {errors.name && (
                    <p className="text-xs font-semibold text-destructive">{errors.name}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="contact-email" className="font-bold">
                    Email Address <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                    placeholder="you@company.com"
                    className="h-11 rounded-xl bg-white/80"
                  />
                  {errors.email && (
                    <p className="text-xs font-semibold text-destructive">{errors.email}</p>
                  )}
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <Label htmlFor="contact-company" className="font-bold">
                    Company / Organization
                  </Label>
                  <Input
                    id="contact-company"
                    value={form.company}
                    onChange={(e) => handleChange("company", e.target.value)}
                    placeholder="Optional"
                    className="h-11 rounded-xl bg-white/80"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="contact-type" className="font-bold">
                    Inquiry Type
                  </Label>
                  <select
                    id="contact-type"
                    value={form.inquiryType}
                    onChange={(e) => handleChange("inquiryType", e.target.value)}
                    className="w-full h-11 rounded-xl border border-input bg-white/80 px-3 text-sm font-medium outline-none focus:border-ring focus:ring-3 focus:ring-ring/50"
                  >
                    {inquiryTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="contact-message" className="font-bold">
                  Message <span className="text-destructive">*</span>
                </Label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={form.message}
                  onChange={(e) => handleChange("message", e.target.value)}
                  placeholder="Tell us about your hiring needs, interview schedule, or inquiry..."
                  className="w-full rounded-xl border border-input bg-white/80 p-3.5 text-sm font-medium outline-none focus:border-ring focus:ring-3 focus:ring-ring/50 resize-y"
                />
                {errors.message && (
                  <p className="text-xs font-semibold text-destructive">{errors.message}</p>
                )}
              </div>

              <Button
                type="submit"
                size="lg"
                className="w-full sm:w-auto h-12 px-8 rounded-xl bg-primary hover:bg-primary/90 text-white font-bold shadow-lg shadow-primary/20"
              >
                <Send className="w-4 h-4 mr-2" />
                Send Message
              </Button>
            </form>
          )}
        </motion.div>
      </div>
    </PublicPageLayout>
  );
}
