"use client";

import {
  AlertCircle,
  BadgeDollarSign,
  BriefcaseBusiness,
  CheckCircle2,
  Clock3,
  Loader2,
  Mail,
  MessageSquare,
  Send,
  ShieldCheck,
  User,
} from "lucide-react";
import { type FormEvent, type ReactNode, useMemo, useState } from "react";

type FormState = "idle" | "loading" | "success" | "error";

const projectTypes = [
  "Full-stack web app",
  "AI / automation system",
  "SaaS product",
  "Enterprise software",
  "Dashboard / analytics",
  "LMS / education platform",
  "Frontend rebuild",
  "Other",
];

const budgets = [
  "Not sure yet",
  "$1k - $3k",
  "$3k - $7k",
  "$7k - $15k",
  "$15k+",
  "Enterprise / long-term",
];

const timelines = [
  "ASAP",
  "1 - 2 weeks",
  "1 month",
  "2 - 3 months",
  "Flexible",
];

const fieldControlClass =
  "contact-input w-full bg-white text-zinc-950 placeholder:text-zinc-500 border border-zinc-300 focus:border-zinc-950 focus:ring-2 focus:ring-zinc-950/20 dark:bg-white dark:text-zinc-950 dark:placeholder:text-zinc-500 dark:border-zinc-300 dark:focus:border-zinc-950";

export function ContactForm() {
  const [status, setStatus] = useState<FormState>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [messageLength, setMessageLength] = useState(0);

  const helperText = useMemo(() => {
    if (status === "loading") return "Sending your message securely...";
    if (status === "success") return "Message sent. I’ll get back to you soon.";
    if (status === "error") return errorMessage;
    return "Tell me what you want to build, improve, automate, or launch.";
  }, [status, errorMessage]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setStatus("loading");
    setErrorMessage("");

    const form = event.currentTarget;
    const formData = new FormData(form);

    const payload = {
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      subject: String(formData.get("subject") ?? ""),
      projectType: String(formData.get("projectType") ?? ""),
      budget: String(formData.get("budget") ?? ""),
      timeline: String(formData.get("timeline") ?? ""),
      message: String(formData.get("message") ?? ""),
      company: String(formData.get("company") ?? ""),
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          typeof result.error === "string"
            ? result.error
            : "Failed to send message."
        );
      }

      setStatus("success");
      setMessageLength(0);
      form.reset();
    } catch (error) {
      setStatus("error");
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.08] p-5 text-left shadow-2xl shadow-black/20 backdrop-blur md:p-7"
    >
      <div className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-white/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-56 w-56 rounded-full bg-white/5 blur-3xl" />

      <div className="relative">
        <div className="mb-6 flex flex-col justify-between gap-4 border-b border-white/10 pb-5 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-zinc-300">
              Contact Form
            </p>
            <h3 className="mt-2 text-2xl font-black text-white">
              Send a project inquiry
            </h3>
          </div>

          <div className="inline-flex w-fit items-center rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-2 text-sm font-bold text-emerald-200">
            <ShieldCheck className="mr-2 h-4 w-4" />
            Powered by Resend
          </div>
        </div>

        <input
          type="text"
          name="company"
          tabIndex={-1}
          autoComplete="off"
          className="hidden"
          aria-hidden="true"
        />

        <div className="grid gap-4 md:grid-cols-2">
          <Field label="Name" icon={<User className="h-4 w-4" />}>
            <input
              name="name"
              required
              placeholder="Your name"
              className={fieldControlClass}
            />
          </Field>

          <Field label="Email" icon={<Mail className="h-4 w-4" />}>
            <input
              name="email"
              type="email"
              required
              placeholder="you@example.com"
              className={fieldControlClass}
            />
          </Field>
        </div>

        <div className="mt-4">
          <Field
            label="Subject"
            icon={<BriefcaseBusiness className="h-4 w-4" />}
          >
            <input
              name="subject"
              placeholder="Project, role, collaboration, etc."
              className={fieldControlClass}
            />
          </Field>
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-3">
          <Field
            label="Project Type"
            icon={<BriefcaseBusiness className="h-4 w-4" />}
          >
            <select
              name="projectType"
              defaultValue=""
              className={`${fieldControlClass} appearance-none`}
            >
              <option value="" disabled className="text-zinc-500">
                Select type
              </option>
              {projectTypes.map((item) => (
                <option key={item} value={item} className="text-zinc-950">
                  {item}
                </option>
              ))}
            </select>
          </Field>

          <Field label="Budget" icon={<BadgeDollarSign className="h-4 w-4" />}>
            <select
              name="budget"
              defaultValue=""
              className={`${fieldControlClass} appearance-none`}
            >
              <option value="" disabled className="text-zinc-500">
                Select range
              </option>
              {budgets.map((item) => (
                <option key={item} value={item} className="text-zinc-950">
                  {item}
                </option>
              ))}
            </select>
          </Field>

          <Field label="Timeline" icon={<Clock3 className="h-4 w-4" />}>
            <select
              name="timeline"
              defaultValue=""
              className={`${fieldControlClass} appearance-none`}
            >
              <option value="" disabled className="text-zinc-500">
                Select timeline
              </option>
              {timelines.map((item) => (
                <option key={item} value={item} className="text-zinc-950">
                  {item}
                </option>
              ))}
            </select>
          </Field>
        </div>

        <div className="mt-4">
          <Field label="Message" icon={<MessageSquare className="h-4 w-4" />}>
            <textarea
              name="message"
              required
              rows={6}
              minLength={10}
              maxLength={1200}
              aria-describedby="message-help"
              placeholder="Tell me what you want to build, the problem you’re solving, and what kind of support you need..."
              onChange={(event) => setMessageLength(event.target.value.length)}
              className={`${fieldControlClass} resize-none`}
            />
          </Field>

          <div
            id="message-help"
            className="mt-2 flex items-center justify-between text-xs font-semibold text-zinc-200"
          >
            <span>Minimum 10 characters</span>
            <span>{messageLength}/1200</span>
          </div>
        </div>

        <button
          type="submit"
          disabled={status === "loading"}
          className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-white px-6 py-3.5 font-black text-zinc-950 shadow-lg shadow-black/10 transition hover:-translate-y-0.5 hover:bg-zinc-200 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === "loading" ? (
            <>
              Sending...
              <Loader2 className="ml-2 h-4 w-4 animate-spin" />
            </>
          ) : (
            <>
              Send Message
              <Send className="ml-2 h-4 w-4" />
            </>
          )}
        </button>

        {status !== "idle" ? (
          <div
            role="status"
            aria-live="polite"
            className={`mt-4 flex items-start gap-3 rounded-2xl px-4 py-3 text-sm font-semibold ${
              status === "success"
                ? "bg-emerald-500/15 text-emerald-200"
                : status === "error"
                  ? "bg-red-500/15 text-red-200"
                  : "bg-white/10 text-zinc-200"
            }`}
          >
            {status === "success" ? (
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
            ) : status === "error" ? (
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            ) : (
              <Loader2 className="mt-0.5 h-4 w-4 shrink-0 animate-spin" />
            )}

            <span>{helperText}</span>
          </div>
        ) : null}
      </div>
    </form>
  );
}

function Field({
  label,
  icon,
  children,
}: {
  label: string;
  icon: ReactNode;
  children: ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-2 flex items-center gap-2 text-sm font-bold text-white">
        {icon}
        {label}
      </span>
      {children}
    </label>
  );
}