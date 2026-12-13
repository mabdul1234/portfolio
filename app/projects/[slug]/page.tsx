import { notFound } from "next/navigation";
import { getProjects, getSite } from "@/lib/content";

export function generateStaticParams() {
  return getProjects().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProjects().find((x) => x.slug === slug);
  return { title: p ? `${p.title} · ${getSite().name}` : "Project" };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const all = getProjects();
  const i = all.findIndex((p) => p.slug === slug);
  if (i < 0) notFound();
  const p = all[i];
  const next = all[(i + 1) % all.length];

  return (
    <article className="case">
      <a href="/#projects" className="mono" style={{ fontSize: 12, letterSpacing: ".14em", textDecoration: "none" }}>← ALL PROJECTS</a>
      <div className="eyebrow" style={{ marginTop: 40 }}>{p.role}</div>
      <h1 className="head" style={{ fontSize: 44, lineHeight: 1.05, margin: "10px 0 16px" }}>{p.title}</h1>
      <p style={{ fontSize: 19, lineHeight: 1.6, color: "var(--body)", margin: 0 }} dangerouslySetInnerHTML={{ __html: p.summaryHtml }} />
      {p.cover && <img className="cover" src={p.cover} alt="" />}
      <div className="body" dangerouslySetInnerHTML={{ __html: p.bodyHtml }} />
      {p.gallery.length > 0 && (
        <>
          <h2 className="head" style={{ fontSize: 22, marginTop: 48 }}>Gallery</h2>
          <div className="gallery">{p.gallery.map((g) => <img key={g} src={g} alt="" />)}</div>
        </>
      )}
      {p.documents.length > 0 && (
        <>
          <h2 className="head" style={{ fontSize: 22, marginTop: 48 }}>Documents</h2>
          <div className="docs">{p.documents.map((d) => <a key={d.file} href={d.file} target="_blank">↓ {d.label || "Document"}</a>)}</div>
        </>
      )}
      <a href={`/projects/${next.slug}`} className="row" style={{ marginTop: 72, borderTop: "1px solid var(--line)" }}>
        <span className="num">NEXT</span>
        <div className="txt"><h3>{next.title}</h3></div>
        <span className="go">→</span>
      </a>
    </article>
  );
}
