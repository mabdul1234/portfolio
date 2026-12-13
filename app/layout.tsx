import "./globals.css";
import type { Metadata } from "next";
import "@fontsource-variable/archivo/wdth.css";
import "@fontsource/ibm-plex-sans/400.css";
import "@fontsource/ibm-plex-sans/500.css";
import "@fontsource/ibm-plex-sans/600.css";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";
import { getSite } from "@/lib/content";


export function generateMetadata(): Metadata {
  const s = getSite();
  return { title: `${s.name} · Aerospace Engineer`, description: s.intro };
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const s = getSite();
  return (
    <html lang="en">
      <body>
        <div className="bp shell">
          <nav className="rail" aria-label="Quick links">
            <a href={s.resume || "/#resume"} target={s.resume ? "_blank" : undefined}>RESUME</a>
            <a href="/#projects" className="primary">PROJECTS</a>
          </nav>
          <main>{children}</main>
        </div>
        <nav className="mobile-tabs" aria-label="Quick links">
          <a href={s.resume || "/#resume"}>Resume</a>
          <a href="/#projects" className="primary">Projects</a>
        </nav>
      </body>
    </html>
  );
}
