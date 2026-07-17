import type { Metadata } from "next";
import { CheckoutExperience } from "@/components/checkout/checkout-experience";

export const metadata: Metadata = {
  title: "The Passage",
  description: "A calm, continuous passage from choosing to being received.",
  robots: { index: false, follow: false },
};

export default function CheckoutPage() {
  return <main id="main-content"><CheckoutExperience /></main>;
}
