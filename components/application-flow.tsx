"use client";

import { FormEvent, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { applicationOptions, applicationTracks, assessmentQuestions, programs } from "@/lib/content";

type Track = (typeof applicationTracks)[number]["id"];

type Draft = {
  program: string;
  track: Track;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  gender: string;
  age: string;
  occupation: string;
  education: string;
  referral: string;
  laptop: string;
  why: string;
  answers: Record<string, string>;
};

const steps = [
  { n: "01", label: "Program Type" },
  { n: "02", label: "Personal Details" },
  { n: "03", label: "Background & Motivation" },
];

const field =
  "mt-1.5 w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink outline-none placeholder:text-muted/70";

export function ApplicationFlow() {
  const router = useRouter();
  const requested = useSearchParams().get("program");
  const [step, setStep] = useState(0);
  const [testing, setTesting] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");
  const [draft, setDraft] = useState<Draft>({
    program: programs.some((item) => item.slug === requested) ? requested! : "",
    track: "physical",
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    gender: "",
    age: "",
    occupation: "",
    education: "",
    referral: "",
    laptop: "",
    why: "",
    answers: {},
  });

  function update<K extends keyof Draft>(key: K, value: Draft[K]) {
    setDraft((current) => ({ ...current, [key]: value }));
  }

  function goBack() {
    setError("");
    if (testing) {
      setTesting(false);
      return;
    }
    if (step === 0) {
      router.push("/programs");
      return;
    }
    setStep((current) => current - 1);
  }

  function next(event?: FormEvent) {
    event?.preventDefault();
    const problem = testing ? validateTest(draft) : validate(step, draft);
    if (problem) {
      setError(problem);
      return;
    }
    setError("");
    if (testing) {
      setTesting(false);
      return;
    }
    if (step === steps.length - 1) {
      setDone(true);
      return;
    }
    setStep((current) => current + 1);
  }

  return (
    <div className="flex min-h-dvh flex-col bg-white lg:h-dvh lg:flex-row lg:overflow-hidden">
      <aside className="relative h-56 shrink-0 overflow-hidden bg-charcoal sm:h-72 lg:h-dvh lg:w-1/2">
        <Image
          src="/images/apply-side.png"
          alt="Ready to turn your potential into skills? Apply today, explore new possibilities, and build the skills to create your future in tech."
          fill
          preload
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover object-top lg:object-center"
        />
      </aside>

      <section className="flex min-h-0 flex-1 flex-col px-5 py-6 sm:px-10 lg:h-dvh lg:w-1/2 lg:overflow-y-auto lg:px-12 lg:py-8">
        <div className="flex items-start justify-between gap-4 text-sm">
          <button type="button" onClick={goBack} className="inline-flex items-center gap-2 font-medium text-navy hover:text-orange">
            <ArrowLeftIcon />
            Back
          </button>
          <a href="mailto:support@the-curve.africa" className="text-right text-navy hover:text-orange">
            <span className="inline-flex items-center gap-2 font-medium">
              <HeadsetIcon />
              Need help?
            </span>
            <span className="mt-0.5 block text-xs text-muted">support@the-curve.africa</span>
          </a>
        </div>

        {done ? (
          <SuccessState draft={draft} />
        ) : (
          <>
            <h1 className="mt-8 text-2xl font-bold text-ink sm:text-[1.75rem]">
              {testing ? "Compatibility Test" : "Student Application"}
            </h1>

            {testing ? null : <StepTracker step={step} />}

            <form onSubmit={next} className="mt-6 flex flex-1 flex-col" noValidate>
              {testing ? <AssessmentStep draft={draft} update={update} /> : null}
              {!testing && step === 0 ? <ProgramStep draft={draft} update={update} /> : null}
              {!testing && step === 1 ? <PersonalStep draft={draft} update={update} /> : null}
              {!testing && step === 2 ? <BackgroundStep draft={draft} update={update} /> : null}
              {error ? <p className="mt-4 text-sm text-orange-deep">{error}</p> : null}

              <div className="mt-6 grid gap-3 pb-4">
                <button
                  type="submit"
                  className="h-12 w-full rounded-full bg-orange text-sm font-semibold text-white shadow-[4px_6px_0_var(--color-slate)] hover:bg-orange-deep"
                >
                  {testing ? "Save answers" : step === steps.length - 1 ? "Submit Application" : "Continue"}
                </button>
                {!testing && step === 0 ? (
                  <button
                    type="button"
                    onClick={() => {
                      setError("");
                      setTesting(true);
                    }}
                    className="h-12 w-full rounded-full border border-line bg-white text-sm font-semibold text-ink shadow-[4px_6px_0_var(--color-slate)] hover:bg-cream"
                  >
                    Take Compatibility Test
                  </button>
                ) : null}
              </div>
            </form>
          </>
        )}
      </section>
    </div>
  );
}

function StepTracker({ step }: { step: number }) {
  return (
    <ol className="mt-6 flex flex-wrap items-center gap-x-1.5 gap-y-2 text-xs xl:flex-nowrap xl:gap-2 xl:text-sm">
      {steps.map((item, index) => {
        const active = index === step;
        const done = index < step;
        return (
          <li key={item.n} className="flex items-center gap-2" aria-current={active ? "step" : undefined}>
            <span
              className={`flex size-7 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${
                active || done ? "bg-orange text-white" : "bg-cream-deep text-muted"
              }`}
            >
              {item.n}
            </span>
            <span className={`whitespace-nowrap font-medium ${active || done ? "text-ink" : "text-muted"}`}>{item.label}</span>
            {index < steps.length - 1 ? <span className="mx-0.5 hidden h-px w-4 bg-line sm:block xl:w-6" aria-hidden /> : null}
          </li>
        );
      })}
    </ol>
  );
}

function ProgramStep({
  draft,
  update,
}: {
  draft: Draft;
  update: <K extends keyof Draft>(key: K, value: Draft[K]) => void;
}) {
  return (
    <div>
      <p className="text-sm font-medium text-ink">What program would you like to apply for?</p>
      <div className="mt-4 grid gap-4">
        {applicationTracks.map((track) => {
          const selected = draft.track === track.id;
          return (
            <button
              key={track.id}
              type="button"
              onClick={() => update("track", track.id)}
              className={`rounded-[1.25rem] border p-4 text-left sm:p-5 ${
                selected ? "border-orange bg-cream" : "border-line bg-white"
              }`}
              aria-pressed={selected}
            >
              <span className="flex items-start gap-3">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-cream-deep text-navy">
                  {track.id === "physical" ? <BuildingIcon /> : <CodeIcon />}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-start justify-between gap-3">
                    <span className="font-bold text-ink">{track.title}</span>
                    <span
                      className={`mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full border ${
                        selected ? "border-orange" : "border-line"
                      }`}
                      aria-hidden
                    >
                      {selected ? <span className="size-2 rounded-full bg-orange" /> : null}
                    </span>
                  </span>
                  <ul className="mt-3 grid gap-1.5 text-sm leading-6 text-muted">
                    {track.points.map((point) => (
                      <li key={point} className="flex items-start gap-2">
                        <CheckIcon />
                        {point}
                      </li>
                    ))}
                  </ul>
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function PersonalStep({
  draft,
  update,
}: {
  draft: Draft;
  update: <K extends keyof Draft>(key: K, value: Draft[K]) => void;
}) {
  return (
    <div className="grid gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="First Name">
          <input
            className={field}
            value={draft.firstName}
            onChange={(event) => update("firstName", event.target.value)}
            placeholder="e.g: Yemi"
            autoComplete="given-name"
          />
        </Field>
        <Field label="Last Name">
          <input
            className={field}
            value={draft.lastName}
            onChange={(event) => update("lastName", event.target.value)}
            placeholder="e.g: Adebayo"
            autoComplete="family-name"
          />
        </Field>
      </div>
      <Field label="Email Address">
        <input
          className={field}
          type="email"
          value={draft.email}
          onChange={(event) => update("email", event.target.value)}
          placeholder="e.g: yemiadebayo@gmail.com"
          autoComplete="email"
        />
      </Field>
      <Field label="Phone Number">
        <input
          className={field}
          value={draft.phone}
          onChange={(event) => update("phone", event.target.value)}
          placeholder="e.g: 08134562789"
          autoComplete="tel"
        />
      </Field>
      <Field label="House Address">
        <input
          className={field}
          value={draft.address}
          onChange={(event) => update("address", event.target.value)}
          placeholder="e.g: plot 34, Biscuit Estate, Festac, Lagos, Nigeria"
          autoComplete="street-address"
        />
      </Field>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Gender">
          <select className={field} value={draft.gender} onChange={(event) => update("gender", event.target.value)}>
            <option value="">Select gender</option>
            {applicationOptions.gender.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </Field>
        <Field label="Age">
          <select className={field} value={draft.age} onChange={(event) => update("age", event.target.value)}>
            <option value="">Select age range</option>
            {applicationOptions.age.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </Field>
      </div>
    </div>
  );
}

function BackgroundStep({
  draft,
  update,
}: {
  draft: Draft;
  update: <K extends keyof Draft>(key: K, value: Draft[K]) => void;
}) {
  return (
    <div className="grid gap-4">
      <Field label="Occupation">
        <input
          className={field}
          value={draft.occupation}
          onChange={(event) => update("occupation", event.target.value)}
          placeholder="e.g: Civil Engineer, Fashion designer, Student, etc."
        />
      </Field>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Highest Level of Education">
          <select className={field} value={draft.education} onChange={(event) => update("education", event.target.value)}>
            <option value="">Select highest edu level</option>
            {applicationOptions.education.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </Field>
        <Field label="Where did you hear about the curve?">
          <select className={field} value={draft.referral} onChange={(event) => update("referral", event.target.value)}>
            <option value="">select an option</option>
            {applicationOptions.referral.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </Field>
        <Field label="Do you own a laptop?">
          <select className={field} value={draft.laptop} onChange={(event) => update("laptop", event.target.value)}>
            <option value="">select an option</option>
            {applicationOptions.laptop.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </Field>
        <Field label="What stack are you interested in?">
          <select className={field} value={draft.program} onChange={(event) => update("program", event.target.value)}>
            <option value="">select an option</option>
            {programs.map((item) => (
              <option key={item.slug} value={item.slug}>
                {item.title}
              </option>
            ))}
          </select>
        </Field>
      </div>
      <Field label="Why should we consider you for this opportunity?">
        <textarea
          className={`${field} min-h-32`}
          value={draft.why}
          onChange={(event) => update("why", event.target.value)}
          placeholder="State your reasons"
        />
      </Field>
    </div>
  );
}

function AssessmentStep({
  draft,
  update,
}: {
  draft: Draft;
  update: <K extends keyof Draft>(key: K, value: Draft[K]) => void;
}) {
  return (
    <div>
      <p className="text-sm leading-6 text-muted">A short check so we can place you with the right cohort. There is no pass mark.</p>
      <div className="mt-5 grid gap-4">
        {assessmentQuestions.map((question) => (
          <fieldset key={question.id} className="rounded-2xl border border-line bg-white p-4">
            <legend className="px-1 text-sm font-semibold text-ink">{question.prompt}</legend>
            <div className="mt-3 grid gap-2">
              {question.options.map((option) => {
                const selected = draft.answers[question.id] === option;
                return (
                  <label key={option} className="flex items-center gap-3 text-sm text-navy">
                    <input
                      type="radio"
                      name={question.id}
                      checked={selected}
                      onChange={() => update("answers", { ...draft.answers, [question.id]: option })}
                      className="accent-orange"
                    />
                    {option}
                  </label>
                );
              })}
            </div>
          </fieldset>
        ))}
      </div>
    </div>
  );
}

function SuccessState({ draft }: { draft: Draft }) {
  const chosen = programs.find((item) => item.slug === draft.program);
  return (
    <div className="mt-16 max-w-md">
      <p className="text-sm font-semibold text-orange">Application received</p>
      <h1 className="mt-3 text-3xl font-bold text-ink">You&apos;re in the queue, {draft.firstName}.</h1>
      <p className="mt-4 leading-7 text-muted">
        {`We have your application for ${chosen?.title} (${draft.track === "physical" ? "Physical" : "Virtual"}). We'll write to ${draft.email}.`}
      </p>
      <Link
        href="/programs"
        className="mt-8 inline-flex h-12 items-center justify-center rounded-full bg-orange px-8 text-sm font-semibold text-white shadow-[4px_6px_0_var(--color-slate)]"
      >
        Explore programs
      </Link>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block text-sm font-medium text-ink">
      {label}
      {children}
    </label>
  );
}

function validate(step: number, draft: Draft) {
  if (step === 1) {
    if (!draft.firstName.trim() || !draft.lastName.trim()) return "Enter your first and last name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(draft.email)) return "Enter a valid email address.";
    if (draft.phone.trim().length < 7) return "Enter a phone number we can reach you on.";
    if (!draft.address.trim()) return "Enter your house address.";
    if (!draft.gender) return "Select your gender.";
    if (!draft.age) return "Select your age range.";
  }
  if (step === 2) {
    if (!draft.occupation.trim()) return "Enter your occupation.";
    if (!draft.education) return "Choose your education level.";
    if (!draft.referral) return "Tell us where you heard about The Curve.";
    if (!draft.laptop) return "Tell us if you own a laptop.";
    if (!draft.program) return "Choose a stack.";
    if (draft.why.trim().length < 20) return "Tell us a little more — at least a sentence.";
  }
  return "";
}

function validateTest(draft: Draft) {
  if (assessmentQuestions.some((question) => !draft.answers[question.id])) {
    return "Answer each question to finish.";
  }
  return "";
}

function ArrowLeftIcon() {
  return (
    <svg viewBox="0 0 20 20" className="size-4" fill="none" aria-hidden>
      <path d="M12.5 4.5 7 10l5.5 5.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function HeadsetIcon() {
  return (
    <svg viewBox="0 0 20 20" className="size-4" fill="none" aria-hidden>
      <path d="M4 11V10a6 6 0 1 1 12 0v1" stroke="currentColor" strokeWidth="1.6" />
      <rect x="3" y="10.5" width="3" height="5" rx="1.2" stroke="currentColor" strokeWidth="1.6" />
      <rect x="14" y="10.5" width="3" height="5" rx="1.2" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

function BuildingIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-6" fill="none" aria-hidden>
      <path d="M4 20h16M6 20V8l6-3 6 3v12M10 20v-4h4v4M9 11h.01M12 11h.01M15 11h.01M9 14h.01M12 14h.01M15 14h.01" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function CodeIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-6" fill="none" aria-hidden>
      <path d="m8 8-4 4 4 4M16 8l4 4-4 4M13 6l-2 12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 20 20" className="mt-1 size-4 shrink-0 text-orange" fill="none" aria-hidden>
      <circle cx="10" cy="10" r="7.25" stroke="currentColor" strokeWidth="1.5" />
      <path d="m7 10.2 2 2 4-4.2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
