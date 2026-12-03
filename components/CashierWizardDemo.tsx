"use client";

import { useState } from "react";
import { Icon } from "./Icon";

// Clickable copy of the cashier app's sales wizard (same step indicator and Back/Next
// pattern as the real one), in English with made-up items so no client data shows.
const steps = [
  { label: "Sale info", title: "Who is buying?", rows: [["Date", "3 Dec 2026"], ["Store", "Store 1"], ["Customer", "Walk-in"]] },
  { label: "Items", title: "What are they buying?", rows: [["Rice, 5 kg × 2", "Rp130.000"], ["Cooking oil, 2 L × 1", "Rp38.000"], ["Subtotal", "Rp168.000"]] },
  { label: "Payment", title: "How are they paying?", rows: [["Method", "Cash"], ["Money received", "Rp200.000"], ["Change", "Rp32.000"]] },
  { label: "Check again", title: "Check before saving", rows: [["2 items", "Rp168.000"], ["Paid with", "Cash"], ["Total", "Rp168.000"]] },
] as const;

export function CashierWizardDemo() {
  const [index, setIndex] = useState(0);
  const [saved, setSaved] = useState(false);
  const step = steps[index];
  const last = index === steps.length - 1;
  const go = (i: number) => { setSaved(false); setIndex(i); };

  return (
    <figure id="cashier-sales-demo" tabIndex={-1} className="min-w-0 scroll-mt-28">
      <div className="rounded-2xl border border-ink/15 bg-cream p-4 sm:p-5">
        <p className="text-sm font-bold text-muted" aria-live="polite">Step {index + 1} of {steps.length}: {step.label}</p>
        <ol className="mt-2 flex items-start">
          {steps.map((s, i) => {
            const state = i < index ? "done" : i === index ? "current" : "upcoming";
            return (
              <li key={s.label} className="flex flex-1 flex-col items-center">
                <div className="flex w-full items-center">
                  <span aria-hidden="true" className={`h-0.5 flex-1 ${i === 0 ? "invisible" : i <= index ? "bg-[#1f9d55]" : "bg-ink/15"}`} />
                  <button type="button" onClick={() => go(i)} aria-label={`Go to step ${i + 1}: ${s.label}`} aria-current={state === "current" ? "step" : undefined}
                    className="grid size-11 shrink-0 place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-ink">
                    <span className={`grid size-8 place-items-center rounded-full border-2 text-sm font-bold transition-colors ${
                      state === "done" ? "border-[#1f9d55] bg-[#1f9d55] text-white"
                        : state === "current" ? "border-blue bg-blue text-white"
                          : "border-ink/20 bg-surface text-muted"}`}>
                      {state === "done" ? <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3.5 8.5l3 3 6-7" /></svg> : i + 1}
                    </span>
                  </button>
                  <span aria-hidden="true" className={`h-0.5 flex-1 ${i === steps.length - 1 ? "invisible" : i < index ? "bg-[#1f9d55]" : "bg-ink/15"}`} />
                </div>
                <span className={`mt-0.5 hidden text-center text-xs leading-tight sm:block ${state === "current" ? "font-bold" : "text-muted"}`}>{s.label}</span>
              </li>
            );
          })}
        </ol>

        <div className="mt-4 rounded-xl border border-ink/10 bg-surface p-4">
          <h4 className="text-lg font-bold">{step.title}</h4>
          <dl className="mt-3 flex flex-col gap-2 text-base">
            {step.rows.map(([k, v], i) => (
              <div key={k} className={`flex justify-between gap-3 ${i === step.rows.length - 1 && index > 0 ? "border-t border-ink/10 pt-2 font-bold" : ""}`}>
                <dt>{k}</dt><dd className="font-bold">{v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="mt-4 flex items-center justify-between gap-3">
          {index > 0 ? (
            <button type="button" onClick={() => go(index - 1)} className="inline-flex min-h-12 items-center gap-1 rounded-xl border border-ink/20 px-4 font-bold transition hover:border-ink/40">
              <Icon name="arrowLeft" size={16} /> Back
            </button>
          ) : <span />}
          <button type="button" onClick={() => (last ? setSaved(true) : go(index + 1))}
            className={`inline-flex min-h-12 items-center gap-1 rounded-xl px-5 font-bold text-white transition ${last ? "bg-[#1f9d55] hover:bg-[#178246]" : "bg-blue hover:bg-blue-ink"}`}>
            {last ? (saved ? "Saved ✓" : "Save sale") : <>Next <Icon name="arrowRight" size={16} /></>}
          </button>
        </div>
      </div>
      <figcaption className="px-1 pt-3 text-sm text-muted">
        Try it: the sales flow, rebuilt with made-up items. Tap a step or use Back and Next.
      </figcaption>
    </figure>
  );
}
