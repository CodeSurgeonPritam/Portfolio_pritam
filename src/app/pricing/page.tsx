import type { Metadata } from "next";
import Pricing from "@/components/sections/Pricing";
import PricingExtras from "@/components/sections/PricingExtras";
import { profile } from "@/lib/data";

export const metadata: Metadata = {
  title: `Pricing — ${profile.name}`,
  description:
    "Straightforward pricing — a flat monthly retainer or a fixed price per project.",
};

export default function PricingPage() {
  return (
    <>
      <Pricing />
      <PricingExtras />
    </>
  );
}
