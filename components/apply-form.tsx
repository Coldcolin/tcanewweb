"use client";

import { FormEvent, useState } from "react";
import { programs } from "@/lib/content";

type Fields = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  city: string;
  education: string;
  status: string;
  program: string;
  why: string;
};

const empty: Fields = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  city: "",
  education: "",
  status: "",
  program: "",
  why: "",
};

export function ApplyForm({ program }: { program?: string }) {
  const [values, setValues] = useState<Fields>({ ...empty, program: program ?? "" });
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});
  const [sent, setSent] = useState(false);

  function update(key: keyof Fields, value: string) {
    setValues((current) => ({ ...current, [key]: value }));
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    const next: Partial<Record<keyof Fields, string>> = {};
    if (!values.firstName.trim()) next.firstName = "Enter your first name.";
    if (!values.lastName.trim()) next.lastName = "Enter your last name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) next.email = "Enter a valid email address.";
    if (values.phone.trim().length < 7) next.phone = "Enter a phone number we can reach you on.";
    if (!values.education) next.education = "Choose your education level.";
    if (!values.program) next.program = "Choose a program.";
    if (values.why.trim().length < 20) next.why = "Tell us a little more — at least a sentence.";
    setErrors(next);
    if (Object.keys(next).length === 0) setSent(true);
  }

  if (sent) {
    return (
      <div className="rounded-[2rem] bg-white p-8 shadow-[0_16px_50px_rgba(20,32,51,0.06)]" role="status">
        <h2 className="text-2xl font-bold">Application received</h2>
        <p className="mt-3 text-muted">
          We have {values.firstName}&apos;s application for {programs.find((item) => item.slug === values.program)?.title}. We&apos;ll write to {values.email}.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="rounded-[2rem] bg-white p-6 shadow-[0_16px_50px_rgba(20,32,51,0.06)] sm:p-8" noValidate>
      <fieldset className="grid gap-4 sm:grid-cols-2">
        <legend className="mb-2 text-lg font-bold">About you</legend>
        <Field label="First name" error={errors.firstName}>
          <input className={inputClass} value={values.firstName} onChange={(event) => update("firstName", event.target.value)} autoComplete="given-name" />
        </Field>
        <Field label="Last name" error={errors.lastName}>
          <input className={inputClass} value={values.lastName} onChange={(event) => update("lastName", event.target.value)} autoComplete="family-name" />
        </Field>
        <Field label="Email" error={errors.email}>
          <input className={inputClass} type="email" value={values.email} onChange={(event) => update("email", event.target.value)} autoComplete="email" />
        </Field>
        <Field label="Phone" error={errors.phone}>
          <input className={inputClass} value={values.phone} onChange={(event) => update("phone", event.target.value)} autoComplete="tel" />
        </Field>
        <Field label="City">
          <input className={inputClass} value={values.city} onChange={(event) => update("city", event.target.value)} autoComplete="address-level2" />
        </Field>
        <Field label="Education" error={errors.education}>
          <select className={inputClass} value={values.education} onChange={(event) => update("education", event.target.value)}>
            <option value="">Select</option>
            <option>Secondary school</option>
            <option>University</option>
            <option>Graduate</option>
            <option>Working professional</option>
          </select>
        </Field>
        <Field label="What are you doing now?">
          <select className={inputClass} value={values.status} onChange={(event) => update("status", event.target.value)}>
            <option value="">Select</option>
            <option>In school</option>
            <option>Recently graduated</option>
            <option>Working</option>
            <option>Between roles</option>
          </select>
        </Field>
        <Field label="Program" error={errors.program}>
          <select className={inputClass} value={values.program} onChange={(event) => update("program", event.target.value)}>
            <option value="">Select a program</option>
            {programs.map((item) => (
              <option key={item.slug} value={item.slug}>
                {item.title}
              </option>
            ))}
          </select>
        </Field>
      </fieldset>
      <Field label="Why The Curve" error={errors.why}>
        <textarea className={`${inputClass} min-h-32`} value={values.why} onChange={(event) => update("why", event.target.value)} />
      </Field>
      <button type="submit" className="mt-6 rounded-full bg-orange px-6 py-3 text-sm font-semibold text-white hover:bg-orange-deep">
        Submit application
      </button>
    </form>
  );
}

const inputClass = "mt-1 w-full rounded-2xl border border-line bg-cream px-4 py-3 text-sm outline-none";

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="mt-4 block text-sm font-medium">
      {label}
      {children}
      {error ? <span className="mt-1 block text-xs font-normal text-orange-deep">{error}</span> : null}
    </label>
  );
}
