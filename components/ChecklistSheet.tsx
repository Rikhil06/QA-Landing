"use client";

import { useEffect, useState } from "react";
import type { ChecklistSection } from "@/lib/checklist";

const STORAGE_KEY = "annoture_prelaunch_checklist";

// Interactive, printable checklist. Ticks are kept in this browser only, so a
// tester can work through it over a few sessions.
export default function ChecklistSheet({ sections }: { sections: ChecklistSection[] }) {
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      // eslint-disable-next-line react-hooks/set-state-in-effect -- restore saved ticks after hydration
      if (saved) setChecked(JSON.parse(saved));
    } catch {
      // storage unavailable - start empty
    }
  }, []);

  function toggle(id: string) {
    setChecked((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  }

  function reset() {
    setChecked({});
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  }

  const total = sections.reduce((n, s) => n + s.items.length, 0);
  const done = sections.reduce((n, s) => n + s.items.filter((i) => checked[i.id]).length, 0);

  return (
    <div>
      <div className="print-hide sticky top-20 z-20 mb-8 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-white/10 bg-[#161616]/95 px-5 py-4 backdrop-blur">
        <div className="min-w-[10rem] flex-1">
          <p className="text-sm text-white/70">
            <span className="font-semibold text-white">{done}</span> of {total} checked
          </p>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-violet-500 transition-all"
              style={{ width: `${total ? (done / total) * 100 : 0}%` }}
            />
          </div>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={reset}
            className="rounded-lg border border-white/10 px-4 py-2 text-sm text-white/60 transition-colors hover:border-white/20 hover:text-white"
          >
            Reset
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="rounded-lg bg-white px-4 py-2 text-sm font-semibold text-[#0F0F0F] transition-colors hover:bg-white/90"
          >
            Print / save as PDF
          </button>
        </div>
      </div>

      <div className="space-y-10">
        {sections.map((section, si) => (
          <section key={section.id} className="print-section">
            <h2 className="mb-4 text-lg font-bold text-white">
              <span className="mr-2 text-violet-400">{si + 1}.</span>
              {section.title}
            </h2>
            <ul className="space-y-2">
              {section.items.map((item) => (
                <li key={item.id}>
                  <label className="flex cursor-pointer gap-3 rounded-lg border border-white/8 bg-white/2 px-4 py-3 transition-colors hover:border-white/15">
                    <input
                      type="checkbox"
                      checked={!!checked[item.id]}
                      onChange={() => toggle(item.id)}
                      className="mt-0.5 h-4 w-4 shrink-0 accent-violet-500"
                    />
                    <span className="text-sm leading-relaxed">
                      <span className={`font-medium ${checked[item.id] ? "text-white/40 line-through" : "text-white"}`}>
                        {item.label}
                      </span>
                      {item.detail && <span className="text-white/50"> - {item.detail}</span>}
                    </span>
                  </label>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
