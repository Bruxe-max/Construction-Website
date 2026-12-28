"use client";

import { useRef, useState, type FormEvent, type ReactNode } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { X } from "lucide-react";
import { AREAS, LIMITS, VERTICALS, sanitize, submitInquiry, validate, type Inquiry, type InquiryErrors } from "@/lib/rfq";

gsap.registerPlugin(useGSAP);

const CITIES = ["Chennai / Sriperumbudur", "Bengaluru", "Hyderabad", "Mumbai / Pune", "NCR"];
const control = "mt-2 w-full rounded-sm border bg-concrete px-3 py-2.5 text-base text-bone aria-invalid:border-accent";

type Status = { kind: "idle" | "sending" | "failed" } | { kind: "done"; reference: string };

function Field({ name, label, error, children }: { name: keyof Inquiry; label: string; error?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={`rfq-${name}`} className="type-spec text-muted">{label}</label>
      {children}
      {error && <p id={`rfq-${name}-error`} className="mt-1 text-sm text-accent">{error}</p>}
    </div>
  );
}

export default function RfqDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [errors, setErrors] = useState<InquiryErrors>({});

  useGSAP(
    () => {
      const node = dialog.current;
      if (!node) return;
      const duration = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 0.45;

      if (open) {
        if (!node.open) node.showModal();
        document.documentElement.style.overflow = "hidden";
        gsap.fromTo("[data-scrim]", { opacity: 0 }, { opacity: 1, duration, overwrite: true });
        gsap.fromTo("[data-panel]", { xPercent: 100 }, { xPercent: 0, duration, ease: "power3.out", overwrite: true });
      } else if (node.open) {
        gsap.to("[data-scrim]", { opacity: 0, duration, overwrite: true });
        gsap.to("[data-panel]", {
          xPercent: 100,
          duration,
          ease: "power3.in",
          overwrite: true,
          onComplete: () => {
            node.close();
            document.documentElement.style.overflow = "";
          },
        });
      }
    },
    { dependencies: [open], scope: dialog },
  );

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = new FormData(form);
    const read = (key: keyof Inquiry) => String(values.get(key) ?? "");
    const inquiry = sanitize({
      company: read("company"),
      vertical: read("vertical"),
      area: read("area"),
      city: read("city"),
      email: read("email"),
      brief: read("brief"),
    });

    const found = validate(inquiry);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    setStatus({ kind: "sending" });
    try {
      setStatus({ kind: "done", reference: await submitInquiry(inquiry) });
    } catch {
      setStatus({ kind: "failed" });
    }
  }

  const attrs = (name: keyof Inquiry) => ({
    id: `rfq-${name}`,
    name,
    maxLength: LIMITS[name],
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `rfq-${name}-error` : undefined,
    className: control,
  });

  return (
    <dialog
      ref={dialog}
      data-lenis-prevent
      aria-labelledby="rfq-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClose={() => {
        // Covers browsers that force-close on a repeated Escape.
        document.documentElement.style.overflow = "";
        onClose();
      }}
      className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-hidden bg-transparent p-0 text-bone backdrop:bg-transparent"
    >
      <div data-scrim onClick={onClose} className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
      <div data-panel className="absolute inset-y-0 right-0 w-full max-w-lg overflow-y-auto overscroll-contain border-l border-white/10 bg-steel p-6 sm:p-10">
        <div className="flex items-start justify-between gap-4 border-b pb-6">
          <h2 id="rfq-title" className="type-display text-3xl uppercase">Tender / RFQ</h2>
          <button type="button" onClick={onClose} aria-label="Close" className="cursor-pointer p-1">
            <X className="size-6" />
          </button>
        </div>

        {status.kind === "done" ? (
          <div role="status" className="pt-8">
            <p className="type-spec text-muted">Tender reference ID</p>
            <p className="type-display mt-3 border-y py-6 text-4xl text-accent">{status.reference}</p>
            <p className="mt-6 text-muted">Demo mode: your details passed validation but have not been sent to Vectra.</p>
            <button
              type="button"
              autoFocus
              onClick={() => setStatus({ kind: "idle" })}
              className="type-spec mt-8 cursor-pointer border px-4 py-3 hover:border-accent"
            >
              Submit Another Inquiry
            </button>
          </div>
        ) : (
          <form noValidate onSubmit={handleSubmit} className="grid gap-5 pt-8">
            <Field name="company" label="Company / Organization *" error={errors.company}>
              <input {...attrs("company")} required autoComplete="organization" />
            </Field>
            <Field name="vertical" label="Project Vertical" error={errors.vertical}>
              <select {...attrs("vertical")}>
                {VERTICALS.map((v) => <option key={v}>{v}</option>)}
              </select>
            </Field>
            <Field name="area" label="Estimated Built-up Area" error={errors.area}>
              <select {...attrs("area")}>
                {AREAS.map((a) => <option key={a}>{a}</option>)}
              </select>
            </Field>
            <Field name="city" label="Project City / Corridor" error={errors.city}>
              <input {...attrs("city")} list="rfq-cities" />
              <datalist id="rfq-cities">
                {CITIES.map((c) => <option key={c} value={c} />)}
              </datalist>
            </Field>
            <Field name="email" label="Corporate Email *" error={errors.email}>
              <input {...attrs("email")} type="email" required autoComplete="email" />
            </Field>
            <Field name="brief" label="Project Brief / Timeline (optional)" error={errors.brief}>
              <textarea {...attrs("brief")} rows={4} />
            </Field>
            {status.kind === "failed" && (
              <p role="alert" className="text-accent">Submission failed. Please try again.</p>
            )}
            <button
              type="submit"
              disabled={status.kind === "sending"}
              className="cursor-pointer rounded-sm bg-accent py-3.5 font-semibold text-concrete disabled:opacity-60"
            >
              {status.kind === "sending" ? "Submitting…" : "Submit Inquiry"}
            </button>
          </form>
        )}
      </div>
    </dialog>
  );
}