"use client";

import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import { type FormEvent, useState } from "react";

type FormState = "idle" | "loading" | "success" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<FormState>("idle");
  const [errorMessage, setErrorMessage] = useState("");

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
      message: String(formData.get("message") ?? ""),
      company: String(formData.get("company") ?? ""),
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(typeof result.error === "string" ? result.error : "Your message could not be sent.");
      }

      setStatus("success");
      form.reset();
    } catch (error) {
      setStatus("error");
      setErrorMessage(error instanceof Error ? error.message : "Something went wrong. Please try again.");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="contact-form">
      <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="form-field">
          <span>Name</span>
          <input name="name" required autoComplete="name" placeholder="Your name" className="contact-input" />
        </label>
        <label className="form-field">
          <span>Email</span>
          <input name="email" type="email" required autoComplete="email" placeholder="you@example.com" className="contact-input" />
        </label>
      </div>

      <label className="form-field mt-5">
        <span>Subject</span>
        <input name="subject" autoComplete="off" placeholder="Frontend role, project, or collaboration" className="contact-input" />
      </label>

      <label className="form-field mt-5">
        <span>Message</span>
        <textarea
          name="message"
          required
          minLength={10}
          maxLength={2000}
          rows={6}
          placeholder="Tell me a little about the opportunity or product."
          className="contact-input resize-none"
        />
      </label>

      <button type="submit" disabled={status === "loading"} className="button button--lime mt-6 w-full justify-center">
        {status === "loading" ? (
          <>Sending <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /></>
        ) : (
          <>Send message <Send className="h-4 w-4" aria-hidden="true" /></>
        )}
      </button>

      {status === "success" || status === "error" ? (
        <div className={`form-status ${status === "success" ? "form-status--success" : "form-status--error"}`} role="status" aria-live="polite">
          {status === "success" ? <CheckCircle2 className="h-4 w-4 shrink-0" /> : <AlertCircle className="h-4 w-4 shrink-0" />}
          <span>{status === "success" ? "Message sent — thank you. I’ll get back to you soon." : errorMessage}</span>
        </div>
      ) : null}
    </form>
  );
}
