import type { Metadata } from "next";
import Contact from "@/components/sections/Contact";
import ContactExtras from "@/components/sections/ContactExtras";
import { profile } from "@/lib/data";

export const metadata: Metadata = {
  title: `Contact — ${profile.name}`,
  description:
    "Get in touch about full-stack opportunities and freelance projects.",
};

export default function ContactPage() {
  return (
    <>
      <Contact />
      <ContactExtras />
    </>
  );
}
