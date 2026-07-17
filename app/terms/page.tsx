import type { Metadata } from "next";

export const metadata: Metadata = { title: "Terms" };

export default function TermsPage() {
  return (
    <main id="main-content" className="page-gutter mx-auto min-h-screen max-w-content pb-40 pt-48">
      <p className="label-micro text-bone-dim">Quiet utility</p>
      <h1 className="text-statement mt-8">Terms</h1>
      <div className="text-body mt-16 max-w-prose space-y-8 text-bone-dim">
        <p>Every piece is described and presented with care. Prices are shown in pounds sterling and include applicable taxes unless stated otherwise.</p>
        <p>Delivery, returns, and care arrangements are confirmed before you cross the final threshold. Write to the concierge if anything is unclear.</p>
      </div>
    </main>
  );
}
