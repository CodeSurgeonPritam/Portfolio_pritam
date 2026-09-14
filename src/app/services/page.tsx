import type { Metadata } from "next";
import ServicesShowcase from "@/components/sections/ServicesShowcase";
import { profile } from "@/lib/data";

export const metadata: Metadata = {
  title: `Services — ${profile.name}`,
  description:
    "Full-stack web and mobile builds, reusable UI systems, auth & integrations, and Shopify apps — end to end, with a proven track record at 1,000+ user scale.",
};

export default function ServicesPage() {
  return <ServicesShowcase />;
}
