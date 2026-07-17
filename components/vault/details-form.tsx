"use client";

import { useState } from "react";

export function DetailsForm() {
  const [saved, setSaved] = useState(false);
  return (
    <form onSubmit={(event) => { event.preventDefault(); setSaved(true); }} className="max-w-xl space-y-10">
      <label className="block">
        <span className="label-micro text-bone-dim">Name</span>
        <input name="name" autoComplete="name" defaultValue="Aura Member" className="mt-4 w-full border-b border-concrete-700 bg-transparent py-4 text-body outline-none focus:border-bone" />
      </label>
      <label className="block">
        <span className="label-micro text-bone-dim">Correspondence</span>
        <input name="email" type="email" autoComplete="email" defaultValue="member@example.com" className="mt-4 w-full border-b border-concrete-700 bg-transparent py-4 text-body outline-none focus:border-bone" />
      </label>
      <label className="block">
        <span className="label-micro text-bone-dim">Address</span>
        <input name="street-address" autoComplete="street-address" defaultValue="Held privately" className="mt-4 w-full border-b border-concrete-700 bg-transparent py-4 text-body outline-none focus:border-bone" />
      </label>
      <div className="flex items-center gap-8">
        <button type="submit" className="editorial-link label" data-cursor="SAVE">Save</button>
        <p className="label-micro text-bone-dim" aria-live="polite">{saved ? "Your details have settled." : ""}</p>
      </div>
      <button type="button" className="label-micro focus-ring text-concrete-300 transition-colors hover:text-bone-dim">Leave the Vault</button>
    </form>
  );
}
