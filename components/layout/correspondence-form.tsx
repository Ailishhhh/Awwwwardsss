"use client";

import { useState } from "react";

export function CorrespondenceForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    const response = await fetch("/api/correspondence", { method: "POST", body: new FormData(event.currentTarget) });
    setStatus(response.ok ? "sent" : "error");
    if (response.ok) event.currentTarget.reset();
  }
  return (
    <form className="max-w-sm" onSubmit={submit}>
      <label htmlFor="correspondence" className="text-sm text-bone-dim">Enter the correspondence</label>
      <div className="mt-5 flex border-b border-concrete-700 focus-within:border-bone">
        <input id="correspondence" name="email" type="email" autoComplete="email" required placeholder="Your email" className="min-w-0 flex-1 bg-transparent py-3 text-sm text-bone outline-none placeholder:text-concrete-300" />
        <button type="submit" disabled={status === "sending"} className="label-micro focus-ring px-2 disabled:opacity-40" data-cursor="ENTER" aria-label="Join the correspondence">{status === "sending" ? "Holding" : "Enter"}</button>
      </div>
      <p className="label-micro mt-4 min-h-4 text-bone-dim" aria-live="polite">{status === "sent" ? "You are inside." : status === "error" ? "The line is quiet. Try again." : ""}</p>
    </form>
  );
}
