"use client";

import { useState } from "react";
import { CHECKLIST_PATH } from "@/lib/resources";

type Status = "idle" | "sending" | "sent" | "error";

// Email capture for the free pre-launch QA checklist. `source` records which
// page the form was on, so downloads can be traced back to a post.
export default function ChecklistDownload({ source }: { source: string }) {
  const [email, setEmail] = useState("");
  const [optIn, setOptIn] = useState(false);
  const [website, setWebsite] = useState(""); // honeypot
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/checklist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, optIn, website, source }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || "Something went wrong. Please try again.");
        setStatus("error");
        return;
      }
      setStatus("sent");
    } catch {
      setError("Something went wrong. Please try again.");
      setStatus("error");
    }
  }

  return (
    <div className="my-10 rounded-xl border border-violet-500/25 bg-violet-500/8 px-6 py-6">
      <p className="mb-1 text-xs font-medium uppercase tracking-widest text-violet-300">Free download</p>
      <p className="mb-1 text-lg font-semibold text-white">Get the pre-launch QA checklist</p>
      <p className="mb-5 text-sm leading-relaxed text-white/55">
        10 sections, every check in one printable list you can tick off before each release. We&apos;ll email you
        the link.
      </p>

      {status === "sent" ? (
        <div className="rounded-lg border border-emerald-500/25 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200">
          Sent - check your inbox. Or{" "}
          <a href={CHECKLIST_PATH} className="font-semibold text-white underline underline-offset-2">
            open the checklist now
          </a>
          .
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="flex flex-col gap-3 sm:flex-row">
            <label htmlFor={`checklist-email-${source}`} className="sr-only">
              Email address
            </label>
            <input
              id={`checklist-email-${source}`}
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              className="min-w-0 flex-1 rounded-lg border border-white/10 bg-[#1a1a1a] px-4 py-2.5 text-sm text-white placeholder:text-white/30 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-violet-500/50"
            />
            <button
              type="submit"
              disabled={status === "sending"}
              className="whitespace-nowrap rounded-lg bg-violet-500 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-violet-400 disabled:opacity-60"
            >
              {status === "sending" ? "Sending..." : "Send me the checklist"}
            </button>
          </div>

          {/* Honeypot - hidden from people, filled in by bots */}
          <input
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
            className="absolute -left-[9999px] h-0 w-0 opacity-0"
            aria-hidden="true"
          />

          <label className="flex cursor-pointer items-start gap-2.5 text-xs text-white/50">
            <input
              type="checkbox"
              checked={optIn}
              onChange={(e) => setOptIn(e.target.checked)}
              className="mt-0.5 h-3.5 w-3.5 shrink-0 accent-violet-500"
            />
            <span>Also send me occasional QA tips and Annoture updates. Unsubscribe any time.</span>
          </label>

          {status === "error" && <p className="text-xs text-red-400">{error}</p>}

          <p className="text-xs text-white/35">
            We only use your email to send the checklist
            {" "}(and updates if you tick the box). See our{" "}
            <a href="/privacy-policy" className="underline underline-offset-2 hover:text-white/60">
              privacy policy
            </a>
            .
          </p>
        </form>
      )}
    </div>
  );
}
