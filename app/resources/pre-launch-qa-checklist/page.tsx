import type { Metadata } from "next";
import Link from "next/link";
import PageLayout from "@/components/PageLayout";
import ChecklistSheet from "@/components/ChecklistSheet";
import { getPreLaunchChecklist, CHECKLIST_PATH, CHECKLIST_POST_SLUG } from "@/lib/checklist";
import { signupUrl } from "@/lib/signup";

// Delivered by email from the checklist download form. Kept out of search so
// the blog post stays the page that ranks.
export const metadata: Metadata = {
  title: "Pre-Launch QA Checklist (Printable)",
  description: "A printable, tickable pre-launch QA checklist covering 10 areas to test before every release.",
  robots: { index: false, follow: true },
  alternates: { canonical: `https://annoture.com${CHECKLIST_PATH}` },
};

export default function PreLaunchChecklistPage() {
  const sections = getPreLaunchChecklist();

  return (
    <PageLayout>
      <div className="print-sheet px-6 pt-32 pb-16">
        <div className="mx-auto max-w-3xl">
          <p className="mb-3 text-xs font-medium uppercase tracking-widest text-violet-300">Free resource</p>
          <h1 className="mb-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            The Pre-Launch QA Checklist
          </h1>
          <p className="mb-2 leading-relaxed text-white/60">
            Run through this before every significant release. Tick items as you go - your progress is saved in
            this browser - or print it and use it on paper.
          </p>
          <p className="print-hide mb-10 text-sm text-white/40">
            Want the reasoning behind each check?{" "}
            <Link href={`/blog/${CHECKLIST_POST_SLUG}`} className="text-white/60 underline underline-offset-2 hover:text-white">
              Read the full guide
            </Link>
            .
          </p>

          <ChecklistSheet sections={sections} />

          <div className="print-hide mt-14 rounded-2xl border border-white/8 bg-white/2 p-8 text-center sm:p-10">
            <h2 className="mb-3 text-xl font-bold text-white">Found something? Log it in one click.</h2>
            <p className="mb-8 leading-relaxed text-white/50">
              Annoture captures the screenshot, URL, browser, OS and screen size for every bug you find while working
              through this list, and puts it on a shared board so nothing gets lost before launch.
            </p>
            <a
              href={signupUrl(CHECKLIST_PATH, "checklist")}
              className="inline-block rounded-xl bg-white px-6 py-3 text-sm font-semibold text-[#0F0F0F] transition-all duration-200 hover:bg-white/90 active:scale-95"
            >
              Get started for free →
            </a>
          </div>

          <p className="print-only mt-10 text-xs">annoture.com - visual bug capture for QA teams</p>
        </div>
      </div>
    </PageLayout>
  );
}
