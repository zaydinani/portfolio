"use server";

export type FormState = { status: "idle" | "success" | "error"; message?: string };

const isEmail = (v: unknown): v is string =>
  typeof v === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

// TODO: connect to a newsletter provider (e.g. Buttondown, ConvertKit, Resend Audiences).
export async function subscribe(_prev: FormState, data: FormData): Promise<FormState> {
  const email = data.get("email");
  if (!isEmail(email)) return { status: "error", message: "Please enter a valid email." };
  return { status: "success", message: "You're in. Watch your inbox." };
}

// TODO: connect to an email service (e.g. Resend) to deliver messages.
export async function sendMessage(_prev: FormState, data: FormData): Promise<FormState> {
  const name = data.get("name");
  const email = data.get("email");
  const message = data.get("message");
  if (typeof name !== "string" || !name.trim()) return { status: "error", message: "Please add your name." };
  if (!isEmail(email)) return { status: "error", message: "Please enter a valid email." };
  if (typeof message !== "string" || !message.trim())
    return { status: "error", message: "Please write a short message." };
  return { status: "success", message: "Thanks. I'll reply within two working days." };
}
