"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

type P = { slug: string; short: string; title: string; role: string; summaryHtml: string };
const BLADE = "M-6,-74 C-40,-128 -52,-196 -34,-256 L30,-258 C30,-196 26,-128 22,-74 Z";
const N = 16;

export default function FanCarousel({ projects, caption }: { projects: P[]; caption: string }) {
  const [picked, setPicked] = useState(0);
  const router = useRouter();
  const n = Math.min(projects.length, 8);
  // spread project blades evenly around the 16-blade fan
  const owner: Record<number, number> = {};
  for (let i = 0; i < n; i++) owner[Math.round((i * N) / n) % N] = i;
  const sel = projects[picked];

  return (
    <>
      <div className="fan-wrap" style={{ width: "100%", display: "flex", justifyContent: "center" }}>
        <svg viewBox="0 0 600 600" className="fan" role="img" aria-label="Spinning turbofan. Each highlighted blade is a project; hover to pause and pick one.">
          <defs>
            <radialGradient id="lip" cx="50%" cy="40%" r="60%"><stop offset="0" stopColor="#FFFFFF" /><stop offset=".82" stopColor="#E4E7EB" /><stop offset="1" stopColor="#9AA1AA" /></radialGradient>
            <radialGradient id="intake" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#2A2F36" /><stop offset="1" stopColor="#0E1013" /></radialGradient>
            <linearGradient id="blade" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#5A616B" /><stop offset=".35" stopColor="#2B3037" /><stop offset="1" stopColor="#16191D" /></linearGradient>
            <radialGradient id="cone" cx="38%" cy="35%" r="70%"><stop offset="0" stopColor="#FFFFFF" /><stop offset=".6" stopColor="#D5D9DE" /><stop offset="1" stopColor="#8E959E" /></radialGradient>
            <filter id="sh" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="18" stdDeviation="18" floodColor="#000" floodOpacity=".18" /></filter>
          </defs>
          <circle cx="300" cy="300" r="292" fill="url(#lip)" filter="url(#sh)" />
          <circle cx="300" cy="300" r="262" fill="url(#intake)" />
          <g className="spin">
            {Array.from({ length: N }).map((_, b) => {
              const p = owner[b];
              const isProj = p !== undefined;
              return (
                <g key={b} transform={`translate(300 300) rotate(${b * (360 / N)})`}>
                  <path d={BLADE} fill="url(#blade)" />
                  <path d="M-34,-256 C-52,-196 -40,-128 -6,-74" fill="none" stroke="#B9C0C8" strokeWidth="2" />
                  {isProj && (
                    <path
                      d={BLADE}
                      className="blade-hit"
                      fill={p === picked ? "var(--accent)" : "rgba(255,255,255,0.001)"}
                      stroke={p === picked ? "none" : "rgba(194,65,12,.55)"}
                      strokeWidth="2"
                      onMouseEnter={() => setPicked(p)}
                      onClick={() => router.push(`/projects/${projects[p].slug}`)}
                    />
                  )}
                </g>
              );
            })}
            <circle cx="300" cy="300" r="76" fill="url(#cone)" />
            <path d="M300,300 C300,270 330,260 344,282 C358,306 334,340 300,338 C262,336 248,296 262,268" fill="none" stroke="#1B1E22" strokeWidth="5" strokeLinecap="round" />
          </g>
        </svg>
      </div>
      <div className="mono muted" style={{ fontSize: 11, letterSpacing: ".12em" }}>{caption}</div>
      <div className="chips" role="group" aria-label="Projects">
        {projects.slice(0, n).map((p, i) => (
          <button key={p.slug} className="chip" aria-pressed={i === picked} onClick={() => setPicked(i)}>{p.short}</button>
        ))}
      </div>
      {sel && (
        <article className="card" aria-live="polite">
          <div className="mono muted" style={{ fontSize: 11, letterSpacing: ".1em", textTransform: "uppercase" }}>{sel.role}</div>
          <h2 className="head">{sel.title}</h2>
          <p dangerouslySetInnerHTML={{ __html: sel.summaryHtml }} />
          <a href={`/projects/${sel.slug}`} style={{ display: "inline-block", marginTop: 12, fontSize: 14, fontWeight: 500 }}>Full case study →</a>
        </article>
      )}
    </>
  );
}
