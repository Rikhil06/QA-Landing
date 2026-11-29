import { getPost } from "@/lib/blog";
import { CHECKLIST_POST_SLUG } from "@/lib/resources";

export { CHECKLIST_POST_SLUG, CHECKLIST_PATH, CHECKLIST_URL } from "@/lib/resources";

// The downloadable checklist is built from the blog post, so editing the post
// keeps both in sync. Sections are the post's "Section N - Title" headings,
// and items are the bullet lists under each one ("Label - detail").

export type ChecklistItem = { id: string; label: string; detail?: string };
export type ChecklistSection = { id: string; title: string; items: ChecklistItem[] };

const SECTION_HEADING = /^Section (\d+) - (.+)$/;

export function getPreLaunchChecklist(): ChecklistSection[] {
  const post = getPost(CHECKLIST_POST_SLUG);
  if (!post) return [];

  const sections: ChecklistSection[] = [];
  let current: ChecklistSection | null = null;

  for (const block of post.content) {
    if (block.type === "h2") {
      const match = SECTION_HEADING.exec(block.text);
      current = match ? { id: `s${match[1]}`, title: match[2], items: [] } : null;
      if (current) sections.push(current);
    } else if (current && (block.type === "ul" || block.type === "ol")) {
      for (const text of block.items) {
        const split = text.indexOf(" - ");
        const label = split === -1 ? text : text.slice(0, split);
        const detail = split === -1 ? undefined : text.slice(split + 3);
        current.items.push({ id: `${current.id}-${current.items.length + 1}`, label, detail });
      }
    }
  }

  return sections.filter((s) => s.items.length > 0);
}
