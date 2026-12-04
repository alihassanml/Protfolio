"use client";

import { useState, type FormEvent } from "react";
import { ChevronDown } from "lucide-react";
import { site } from "@/lib/site";
import { fill } from "@/lib/i18n/config";

type Status = "idle" | "submitting" | "success" | "error";

type Web3FormsResponse = { success: boolean; message?: string };

/** Values sent to the inbox stay in English whatever the page language;
 * only their labels are translated. */
const projectTypes = [
  "Agents or LLMs",
  "Voice AI",
  "RAG or document AI",
  "Computer vision",
  "MLOps or deployment",
  "AI product build",
  "Something else",
];

export type FormCopy = {
  name: string;
  namePlaceholder: string;
  email: string;
  emailPlaceholder: string;
  projectType: string;
  projectTypes: string[];
  message: string;
  messagePlaceholder: string;
  send: string;
  sending: string;
  successTitle: string;
  successBody: string;
  networkError: string;
  serviceError: string;
};

/* Shared tokens from globals.css: `field` sets the control height and type
 * size, `label` the label style, so every form on the site matches. */
const fieldClass = "field";
const labelClass = "label block";

export default function ContactForm({ copy, language }: { copy: FormCopy; language: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setError("");

    const values = Object.fromEntries(new FormData(event.currentTarget));

    let response: Response;
    try {
      response = await fetch(site.formEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({ access_key: site.formKey, ...values }),
      });
    } catch {
      setError(fill(copy.networkError, { email: site.email }));
      setStatus("error");
      return;
    }

    const result = (await response.json().catch(() => null)) as
      | Web3FormsResponse
      | null;

    if (response.ok && result?.success) {
      setStatus("success");
      return;
    }

    const reason = result?.message ? ` (${result.message.replace(/\.$/, "")})` : "";
    setError(fill(copy.serviceError, { reason, email: site.email }));
    setStatus("error");
  }

  const submitting = status === "submitting";

  if (status === "success") {
    return (
      <div role="status" className="border-t border-signal pt-6">
        <h2 className="title">{copy.successTitle}</h2>
        <p className="lead mt-4">{copy.successBody}</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-10">
      {/* Honeypot: hidden from people, filled in by bots. */}
      <input
        type="checkbox"
        name="botcheck"
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />
      <input
        type="hidden"
        name="subject"
        value={`New project enquiry via ${site.url}`}
        readOnly
      />
      {/* Which language version the enquiry came from. */}
      <input type="hidden" name="language" value={language} readOnly />

      <div className="grid gap-10 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className={labelClass}>
            {copy.name}
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder={copy.namePlaceholder}
            className={`mt-2 ${fieldClass}`}
          />
        </div>

        <div>
          <label htmlFor="contact-email" className={labelClass}>
            {copy.email}
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            dir="ltr"
            required
            autoComplete="email"
            placeholder={copy.emailPlaceholder}
            className={`mt-2 ${fieldClass} rtl:text-right`}
          />
        </div>
      </div>

      <div>
        <label htmlFor="contact-project-type" className={labelClass}>
          {copy.projectType}
        </label>
        <div className="relative mt-2">
          <select
            id="contact-project-type"
            name="project_type"
            defaultValue={projectTypes[0]}
            className={`appearance-none pe-10 ${fieldClass} [&>option]:bg-panel`}
          >
            {projectTypes.map((type, i) => (
              <option key={type} value={type}>
                {copy.projectTypes[i] ?? type}
              </option>
            ))}
          </select>
          <ChevronDown
            size={22}
            aria-hidden
            className="pointer-events-none absolute end-0 top-1/2 -translate-y-1/2 text-paper-mute"
          />
        </div>
      </div>

      <div>
        <label htmlFor="contact-message" className={labelClass}>
          {copy.message}
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={5}
          placeholder={copy.messagePlaceholder}
          className={`mt-2 resize-y ${fieldClass}`}
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="btn btn-solid w-full sm:w-auto"
      >
        {submitting ? copy.sending : copy.send}{" "}
        <span aria-hidden className="inline-block rtl:-scale-x-100">→</span>
      </button>

      <div role="status" aria-live="polite">
        {status === "error" && (
          <p className="border-s-2 border-signal ps-4 text-paper">
            {error}
          </p>
        )}
      </div>
    </form>
  );
}
