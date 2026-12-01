"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import {
  contactSchema,
  contactServices,
  type ContactFormInput,
  type ContactFormValues,
} from "@/lib/validations/contact";

const inputClass =
  "mt-2 block w-full border border-border bg-background px-4 py-3 text-foreground outline-none transition-colors placeholder:text-muted/70 focus:border-accent focus:ring-1 focus:ring-accent";

export function ContactForm() {
  const [serverError, setServerError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactFormInput, undefined, ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", company: "", email: "", phone: "", service: undefined, message: "", website: "" },
  });

  async function onSubmit(values: ContactFormValues) {
    setServerError("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const result = (await response.json()) as {
        success: boolean;
        message?: string;
        errors?: Record<string, string[] | undefined>;
      };

      if (!response.ok || !result.success) {
        setServerError(result.message || "We couldn't submit your enquiry right now. Please try again.");
        return;
      }

      setSubmitted(true);
    } catch {
      setServerError("We couldn't submit your enquiry right now. Please try again.");
    }
  }

  if (submitted) {
    return (
      <div role="status" className="border-t border-border pt-8">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-accent">Success</p>
        <h2 className="mt-5 text-3xl font-medium tracking-[-0.03em] text-foreground">Enquiry received.</h2>
        <p className="mt-5 leading-7 text-muted">
          Thank you for contacting INDGEOX. Your enquiry has been received and our team will get back to you soon.
        </p>
        <button
          type="button"
          onClick={() => { reset(); setSubmitted(false); }}
          className="mt-8 text-sm font-semibold uppercase tracking-[0.12em] text-accent underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
      <div className="absolute -left-[10000px] h-px w-px overflow-hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" tabIndex={-1} autoComplete="off" {...register("website")} />
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Name *" id="name" error={errors.name?.message}>
          <input id="name" type="text" autoComplete="name" placeholder="Your name" className={inputClass} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "name-error" : undefined} {...register("name")} />
        </Field>
        <Field label="Company" id="company" error={errors.company?.message}>
          <input id="company" type="text" autoComplete="organization" placeholder="Company name" className={inputClass} aria-invalid={Boolean(errors.company)} aria-describedby={errors.company ? "company-error" : undefined} {...register("company")} />
        </Field>
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Email *" id="email" error={errors.email?.message}>
          <input id="email" type="email" autoComplete="email" placeholder="you@company.com" className={inputClass} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "email-error" : undefined} {...register("email")} />
        </Field>
        <Field label="Phone" id="phone" error={errors.phone?.message}>
          <input id="phone" type="tel" autoComplete="tel" placeholder="Optional" className={inputClass} aria-invalid={Boolean(errors.phone)} aria-describedby={errors.phone ? "phone-error" : undefined} {...register("phone")} />
        </Field>
      </div>
      <Field label="Service *" id="service" error={errors.service?.message}>
        <select id="service" className={inputClass} defaultValue="" aria-invalid={Boolean(errors.service)} aria-describedby={errors.service ? "service-error" : undefined} {...register("service")}>
          <option value="" disabled>Select a service</option>
          {contactServices.map((service) => <option key={service} value={service}>{service}</option>)}
        </select>
      </Field>
      <Field label="Message *" id="message" error={errors.message?.message}>
        <textarea id="message" rows={6} placeholder="Tell us what you need to measure, map or understand." className={`${inputClass} resize-y`} aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? "message-error" : undefined} {...register("message")} />
      </Field>
      {serverError && <p role="alert" className="border-l-2 border-red-500 px-4 py-2 text-sm text-red-700 dark:text-red-300">{serverError}</p>}
      <button type="submit" disabled={isSubmitting} className="inline-flex items-center gap-3 bg-accent px-5 py-3 text-sm font-semibold uppercase tracking-[0.1em] text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent">
        {isSubmitting ? "Sending..." : "Send enquiry"} <ArrowUpRight size={16} />
      </button>
    </form>
  );
}

function Field({ label, id, error, children }: { label: string; id: string; error?: string; children: React.ReactNode }) {
  const errorId = `${id}-error`;

  return (
    <div>
      <label htmlFor={id} className="text-sm font-semibold uppercase tracking-[0.1em] text-foreground">{label}</label>
      {children}
      {error && <p id={errorId} role="alert" className="mt-2 text-sm text-red-700 dark:text-red-300">{error}</p>}
    </div>
  );
}
