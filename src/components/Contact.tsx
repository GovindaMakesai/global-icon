"use client";

import { useState, type FormEvent } from "react";
import { contactCopy } from "@/lib/site";
import { SectionHeading } from "@/components/ui";

type Field = "name" | "email" | "subject" | "message";
type Values = Record<Field, string>;

const empty: Values = { name: "", email: "", subject: "", message: "" };

function validate(values: Values) {
  const errors: Partial<Record<Field, string>> = {};
  if (values.name.trim().length < 2) errors.name = "Please enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "Enter a valid email address.";
  }
  if (values.subject.trim().length < 3) errors.subject = "Please add a subject.";
  if (values.message.trim().length < 20) {
    errors.message = "Please write at least 20 characters so the idea is clear.";
  }
  return errors;
}

const fields: { id: Field; label: string; type: string; rows?: number }[] = [
  { id: "name", label: "Name", type: "text" },
  { id: "email", label: "Email", type: "email" },
  { id: "subject", label: "Subject", type: "text" },
  { id: "message", label: "Message", type: "textarea", rows: 6 },
];

export function Contact() {
  const [values, setValues] = useState<Values>(empty);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [notice, setNotice] = useState("");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setNotice("");
      return;
    }
    setNotice(contactCopy.unconfigured);
  }

  return (
    <section id="contact" className="scroll-mt-24 bg-[#070b16] py-24 sm:py-32" aria-labelledby="contact-title">
      <div className="shell grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <SectionHeading
          id="contact-title"
          eyebrow={contactCopy.eyebrow}
          title={contactCopy.title}
          description={contactCopy.support}
        />
        <form noValidate onSubmit={onSubmit} className="glass-card rounded-[28px] p-6 sm:p-8">
          <div className="grid gap-4">
            {fields.map((field) => {
              const error = errors[field.id];
              const describedBy = error ? `${field.id}-error` : undefined;
              const shared =
                "w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition focus:border-[#7ee7ff]";
              return (
                <label key={field.id} className="block text-sm" htmlFor={field.id}>
                  <span className="mb-2 block text-white/80">{field.label}</span>
                  {field.type === "textarea" ? (
                    <textarea
                      id={field.id}
                      name={field.id}
                      rows={field.rows}
                      value={values[field.id]}
                      aria-invalid={Boolean(error)}
                      aria-describedby={describedBy}
                      onChange={(event) =>
                        setValues((current) => ({ ...current, [field.id]: event.target.value }))
                      }
                      className={shared}
                    />
                  ) : (
                    <input
                      id={field.id}
                      name={field.id}
                      type={field.type}
                      autoComplete={field.id === "email" ? "email" : field.id === "name" ? "name" : "off"}
                      value={values[field.id]}
                      aria-invalid={Boolean(error)}
                      aria-describedby={describedBy}
                      onChange={(event) =>
                        setValues((current) => ({ ...current, [field.id]: event.target.value }))
                      }
                      className={shared}
                    />
                  )}
                  {error ? (
                    <span id={`${field.id}-error`} className="mt-2 block text-sm text-[#ffb4b4]">
                      {error}
                    </span>
                  ) : null}
                </label>
              );
            })}
          </div>
          <button
            type="submit"
            className="mt-6 inline-flex h-12 items-center justify-center rounded-full bg-white px-6 text-sm font-semibold text-[#101624]"
          >
            Submit
          </button>
          <p className="mt-4 text-xs leading-relaxed text-white/50" role="status" aria-live="polite">
            {notice ||
              "Submitting checks the form in your browser only. Nothing is transmitted until an email service is connected."}
          </p>
        </form>
      </div>
    </section>
  );
}
