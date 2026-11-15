"use client";

import { useActionState, useId } from "react";
import { sendMessage, subscribe, type FormState } from "@/lib/actions";

const initial: FormState = { status: "idle" };

const field =
  "w-full rounded-btn bg-surface px-4 py-3 text-sm ring-1 ring-border-strong outline-none transition placeholder:text-muted focus:ring-fg/40";

function Status({ state }: { state: FormState }) {
  if (state.status === "idle") return null;
  return (
    <p role="status" className={`mt-3 text-sm ${state.status === "success" ? "text-fg" : "text-danger"}`}>
      {state.status === "success" && <span className="mr-1.5 text-accent">●</span>}
      {state.message}
    </p>
  );
}

export function NewsletterForm() {
  const [state, action, pending] = useActionState(subscribe, initial);
  const id = useId();
  return (
    <form action={action} className="w-full max-w-md">
      <div className="flex flex-col gap-2 sm:flex-row">
        <label htmlFor={id} className="sr-only">Email address</label>
        <input id={id} name="email" type="email" required placeholder="you@company.com" className={field} />
        <button
          type="submit"
          disabled={pending}
          className="shrink-0 rounded-btn bg-accent px-5 py-3 text-sm font-medium text-on-accent transition-colors hover:bg-accent/85 disabled:opacity-60"
        >
          {pending ? "Subscribing…" : "Subscribe"}
        </button>
      </div>
      <Status state={state} />
    </form>
  );
}

export function ContactForm() {
  const [state, action, pending] = useActionState(sendMessage, initial);
  return (
    <form action={action} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-sm">Name</label>
          <input id="name" name="name" required className={field} />
        </div>
        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm">Email</label>
          <input id="email" name="email" type="email" required className={field} />
        </div>
      </div>
      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm">Message</label>
        <textarea id="message" name="message" rows={5} required className={`${field} resize-y`} />
      </div>
      <button
        type="submit"
        disabled={pending}
        className="rounded-btn bg-fg px-5 py-3 text-sm font-medium text-bg transition-colors hover:bg-fg/85 disabled:opacity-60"
      >
        {pending ? "Sending…" : "Send message"}
      </button>
      <Status state={state} />
    </form>
  );
}
