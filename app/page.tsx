import { getProjects, getSite, getTimeline } from "@/lib/content";
import FanCarousel from "@/components/FanCarousel";
import Timeline from "@/components/Timeline";
import Reveal from "@/components/Reveal";
import BlurText from "@/components/BlurText";

export default function Home() {
  const site = getSite();
  const projects = getProjects();
  const timeline = getTimeline();
  const [first, ...rest] = site.name.split(" ");

  return (
    <>
      <header className="topbar">
        <a href="/">{site.name.toUpperCase()}</a>
        <span>{site.headerTag}</span>
      </header>

      <section className="hero">
        <div className="hero-left">
          {site.headshot ? <img className="headshot" src={site.headshot} alt={`${site.name}`} /> : <div className="headshot">Add a headshot in the editor</div>}
          <h1 className="name head">
            <BlurText text={first} animateBy="letters" delay={40} className="" />
            <BlurText text={rest.join(" ")} animateBy="letters" delay={40} className="" />
          </h1>
          <p className="intro">{site.intro}</p>
          <div className="btns">
            <a className="btn dark" href="#projects">View projects</a>
            <a className="btn" href={site.resume || "#resume"} target={site.resume ? "_blank" : undefined}>Resume (PDF)</a>
          </div>
        </div>
        <div className="hero-right">
          <FanCarousel caption={site.fanCaption}
            projects={projects.map(({ slug, short, title, role, summaryHtml }) => ({ slug, short, title, role, summaryHtml }))} />
        </div>
      </section>

      <section id="resume" className="block">
        <Reveal>
          <div className="eyebrow">Flight log</div>
          <h2 className="title head">Career timeline</h2>
        </Reveal>
        <Timeline entries={timeline} />
      </section>

      <section id="projects" className="block">
        <div className="eyebrow">Selected work</div>
        <h2 className="title head">Projects</h2>
        <div className="rows">
          {projects.map((p, i) => (
            <Reveal key={p.slug} delay={0.04 * i}>
              <a className="row" href={`/projects/${p.slug}`}>
                <span className="num">{String(i + 1).padStart(2, "0")}</span>
                <div className="txt">
                  <h3>{p.title}</h3>
                  <div className="role">{p.role}</div>
                  <p dangerouslySetInnerHTML={{ __html: p.summaryHtml }} />
                </div>
                {p.cover ? <img className="thumb" src={p.cover} alt="" /> : <div className="thumb" aria-hidden="true">Add a cover image</div>}
                <span className="go">Case study →</span>
              </a>
            </Reveal>
          ))}
        </div>
      </section>

      <footer className="foot">
        <div className="head" style={{ fontSize: 30 }}>{site.footerLine}</div>
        <div className="links">
          <a href={`mailto:${site.email}`}>Email</a>
          <a href={site.linkedin}>LinkedIn</a>
          {site.github && <a href={site.github}>GitHub</a>}
        </div>
      </footer>
    </>
  );
}
