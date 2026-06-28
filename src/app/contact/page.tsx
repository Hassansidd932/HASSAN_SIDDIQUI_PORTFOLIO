import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { SectionHeading } from "@/components/section-heading";
import { siteConfig } from "@/data/portfolio";

export const metadata: Metadata = {
  title: `Contact | ${siteConfig.name}`,
  description: "Get in touch for collaboration, internships, or conversations about engineering and product design.",
};

export default function ContactPage() {
  return (
    <div className="space-y-8 py-8 sm:py-12">
      <SectionHeading eyebrow="Contact" title="Let’s build something meaningful together." description="Whether you’re looking to collaborate, discuss a project, or explore an internship opportunity, I’d love to hear from you." align="center" />
      <div className="mx-auto max-w-4xl rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-[0_0_0_1px_rgba(255,255,255,0.03)] backdrop-blur-xl sm:p-10">
        <ContactForm />
      </div>
    </div>
  );
}
