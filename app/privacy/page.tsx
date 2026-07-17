import type { Metadata } from "next";

export const metadata: Metadata = { title: "Privacy" };

export default function PrivacyPage() {
  return (
    <main id="main-content" className="page-gutter mx-auto min-h-screen max-w-content pb-40 pt-48">
      <p className="label-micro text-bone-dim">Quiet utility</p>
      <h1 className="text-statement mt-8">Privacy</h1>
      <div className="text-body mt-16 max-w-prose space-y-8 text-bone-dim">
        <p>We keep only what is needed to receive your order, care for your account, and send correspondence you have asked to enter.</p>
        <p>Your details are never sold. You may ask to see, correct, or remove them by writing to the concierge through the Visit page.</p>
      </div>
    </main>
  );
}
