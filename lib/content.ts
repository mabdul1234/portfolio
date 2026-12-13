import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { marked } from "marked";

const root = path.join(process.cwd(), "content");

export type Site = {
  name: string; headerTag: string; intro: string; headshot?: string; resume?: string;
  email: string; linkedin: string; github?: string; fanCaption: string; footerLine: string;
};
export type Doc = { label: string; file: string };
export type Project = {
  slug: string; title: string; short: string; role: string; order: number;
  summary: string; summaryHtml: string; cover?: string; gallery: string[]; documents: Doc[]; bodyHtml: string;
};
export type TimelineEntry = {
  slug: string; label: string; dateLabel: string; start: string; end?: string; current?: boolean; image?: string;
};

// **bold** in a summary becomes a highlighted number
export function highlight(md: string): string {
  const esc = md.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  return esc.replace(/\*\*(.+?)\*\*/g, '<strong class="hl">$1</strong>');
}

export function getSite(): Site {
  return JSON.parse(fs.readFileSync(path.join(root, "site/home.json"), "utf8"));
}

export function getProjects(): Project[] {
  const dir = path.join(root, "projects");
  return fs.readdirSync(dir).filter((f) => f.endsWith(".md")).map((f) => {
    const { data, content } = matter(fs.readFileSync(path.join(dir, f), "utf8"));
    const gallery = (data.gallery || []).map((g: any) => (typeof g === "string" ? g : g?.image)).filter(Boolean);
    return {
      slug: f.replace(/\.md$/, ""),
      title: data.title || "", short: data.short || data.title || "", role: data.role || "",
      order: Number(data.order ?? 99), summary: data.summary || "", summaryHtml: highlight(data.summary || ""),
      cover: data.cover || "", gallery, documents: (data.documents || []).filter((d: Doc) => d?.file),
      bodyHtml: marked.parse(content || "", { async: false }) as string,
    };
  }).sort((a, b) => a.order - b.order);
}

export function getTimeline(): TimelineEntry[] {
  const dir = path.join(root, "timeline");
  return fs.readdirSync(dir).filter((f) => f.endsWith(".json")).map((f) => ({
    slug: f.replace(/\.json$/, ""), ...JSON.parse(fs.readFileSync(path.join(dir, f), "utf8")),
  })).sort((a, b) => a.start.localeCompare(b.start) || a.label.localeCompare(b.label));
}
