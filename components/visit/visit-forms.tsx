"use client";

import { useState } from "react";
import { MagneticButton } from "@/components/ui/magnetic-button";

type FormState = "idle" | "sending" | "sent" | "error";

export function ConciergeForm() {
  const [open, setOpen] = useState(false);
  const [state, setState] = useState<FormState>("idle");

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("sending");
    const response = await fetch("/api/concierge", { method: "POST", body: new FormData(event.currentTarget) });
    setState(response.ok ? "sent" : "error");
  }

  if (!open) {
    return <button type="button" onClick={() => setOpen(true)} className="editorial-link label" data-cursor="WRITE">Write to us</button>;
  }

  return (
    <form onSubmit={submit} className="mx-auto max-w-2xl text-left">
      <label htmlFor="concierge-message" className="label-micro text-bone-dim">Your message</label>
      <textarea id="concierge-message" name="message" required rows={3} autoFocus className="mt-5 w-full resize-none border-b border-concrete-700 bg-transparent py-4 text-body outline-none transition-colors focus:border-bone" placeholder="Tell us how we may receive you" />
      <label htmlFor="concierge-email" className="label-micro mt-10 block text-bone-dim">Where we may write</label>
      <input id="concierge-email" name="email" type="email" required autoComplete="email" className="mt-5 w-full border-b border-concrete-700 bg-transparent py-4 text-body outline-none transition-colors focus:border-bone" placeholder="you@example.com" />
      <div className="mt-10 flex items-center gap-8">
        <button type="submit" disabled={state === "sending"} className="editorial-link label disabled:opacity-40" data-cursor="SEND">{state === "sending" ? "Sending" : "Send quietly"}</button>
        <p className="label-micro text-bone-dim" aria-live="polite">{state === "sent" ? "Your note has been received." : state === "error" ? "The line is quiet. Write to concierge@infiniteaura.example." : ""}</p>
      </div>
    </form>
  );
}

export function AppointmentForm() {
  const [state, setState] = useState<FormState>("idle");

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("sending");
    const response = await fetch("/api/appointments", { method: "POST", body: new FormData(event.currentTarget) });
    setState(response.ok ? "sent" : "error");
  }

  return (
    <form onSubmit={submit} className="mx-auto mt-16 max-w-2xl text-left">
      <div className="grid gap-10 md:grid-cols-2">
        <label className="block"><span className="label-micro text-bone-dim">Your name</span><input name="name" required autoComplete="name" className="mt-4 w-full border-b border-concrete-700 bg-transparent py-4 outline-none focus:border-bone" /></label>
        <label className="block"><span className="label-micro text-bone-dim">Correspondence</span><input name="email" type="email" required autoComplete="email" className="mt-4 w-full border-b border-concrete-700 bg-transparent py-4 outline-none focus:border-bone" /></label>
        <label className="block"><span className="label-micro text-bone-dim">A day</span><input name="date" type="date" required className="mt-4 w-full border-b border-concrete-700 bg-transparent py-4 outline-none focus:border-bone" /></label>
        <label className="block"><span className="label-micro text-bone-dim">A quiet hour</span><select name="time" required defaultValue="" className="mt-4 w-full border-b border-concrete-700 bg-void py-4 outline-none focus:border-bone"><option value="" disabled>Choose a time</option><option>11:00</option><option>13:00</option><option>15:00</option><option>17:00</option></select></label>
      </div>
      <MagneticButton type="submit" disabled={state === "sending"} data-cursor="RESERVE" className="mt-14 w-full disabled:opacity-40">{state === "sending" ? "Holding the room" : "Book a Viewing"}</MagneticButton>
      <p className="label-micro mt-6 min-h-4 text-center text-bone-dim" aria-live="polite">{state === "sent" ? "The room is held. We will write with the details." : state === "error" ? "We could not hold the room. Write to the concierge." : ""}</p>
    </form>
  );
}
