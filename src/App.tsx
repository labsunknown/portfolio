import { useEffect, useMemo, useState } from "react";
import "./App.css";

type Link = { label: string; href: string };
type Project = {
  title: string;
  tagline: string;
  stack: string[];
  links: Link[];
  highlights: string[];
  featured?: boolean;
};

const CONFIG = {
  name: "Your Name",
  headline: "Design Technologist • Creative Front-End • Motion/3D Curious",
  subhead:
    "I build polished interfaces and interactive experiences. Currently expanding into motion, 3D (Three.js), and creative coding — with a strong foundation in problem-solving and systems.",
  location: "New York, NY",
  email: "you@email.com",
  github: "https://github.com/YOUR_USERNAME",
  linkedin: "https://www.linkedin.com/in/YOUR_LINK",
  resumeUrl: "", // optional: add later
};

const SKILLS = {
  creativeDev: ["React", "TypeScript", "Vite", "CSS", "Accessibility", "UI Systems"],
  motion3d: ["Three.js (learning)", "WebGL (learning)", "Motion design (learning)"],
  design: ["Visual Design", "Layout & Typography", "Branding", "Design Critique"],
  systems: ["Git/GitHub", "PowerShell (basic)", "Cloud fundamentals (AWS/Azure)", "Documentation"],
};

const PROJECTS: Project[] = [
  {
    title: "One-Page Portfolio (This Site)",
    tagline: "A fast, responsive, single-page portfolio built with Vite + React + TS.",
    stack: ["React", "TypeScript", "Vite"],
    links: [
      { label: "Repo", href: "https://github.com/YOUR_USERNAME/portfolio" },
      // { label: "Live", href: "https://YOUR_USERNAME.github.io/portfolio/" },
    ],
    highlights: [
      "Clean layout and accessible structure",
      "Project cards optimized for recruiters",
      "Easy to expand with motion/3D experiments",
    ],
    featured: true,
  },
  {
    title: "Three.js Experiments (Starter)",
    tagline: "A space to publish small 3D sketches and interactive scenes.",
    stack: ["Three.js", "React (optional)"],
    links: [{ label: "Repo", href: "https://github.com/YOUR_USERNAME/threejs-experiments" }],
    highlights: [
      "Focused, small experiments (lighting, materials, camera)",
      "Each sketch documented with what you learned",
      "Designed for quick iteration and visual impact",
    ],
  },
  {
    title: "IT Home Lab Walkthrough",
    tagline: "Hands-on lab documentation with screenshots and ticket-style scenarios.",
    stack: ["Windows", "AD/DNS basics", "Documentation"],
    links: [{ label: "Repo", href: "https://github.com/YOUR_USERNAME/it-home-lab-walkthrough" }],
    highlights: [
      "Shows troubleshooting process and clarity",
      "Strong evidence artifact (screenshots + steps)",
      "Useful background for reliability and systems thinking",
    ],
  },
];

function cx(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

function useActiveSection(sectionIds: string[]) {
  const [active, setActive] = useState(sectionIds[0] ?? "");

  useEffect(() => {
    const els = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];

    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => (b.intersectionRatio ?? 0) - (a.intersectionRatio ?? 0))[0];
        if (visible?.target?.id) setActive(visible.target.id);
      },
      { root: null, threshold: [0.2, 0.35, 0.5], rootMargin: "-20% 0px -60% 0px" }
    );

    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [sectionIds]);

  return active;
}

export default function App() {
  const sections = useMemo(() => ["top", "projects", "skills", "about", "contact"], []);
  const active = useActiveSection(sections);

  return (
    <div className="page" id="top">
      <div className="bg" aria-hidden />
      <header className="header">
        <div className="brand">
          <div className="logo" aria-hidden>
            <span />
          </div>
          <div className="brandText">
            <div className="name">{CONFIG.name}</div>
            <div className="tag">{CONFIG.headline}</div>
          </div>
        </div>

        <nav className="nav" aria-label="Primary">
          {[
            ["Projects", "projects"],
            ["Skills", "skills"],
            ["About", "about"],
            ["Contact", "contact"],
          ].map(([label, id]) => (
            <a key={id} className={cx("navLink", active === id && "active")} href={`#${id}`}>
              {label}
            </a>
          ))}
        </nav>

        <div className="ctaRow">
          <a className="btn" href={CONFIG.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a className="btn" href={CONFIG.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          {CONFIG.resumeUrl ? (
            <a className="btn primary" href={CONFIG.resumeUrl} target="_blank" rel="noreferrer">
              Resume
            </a>
          ) : (
            <a className="btn primary" href={`mailto:${CONFIG.email}`}>
              Email
            </a>
          )}
        </div>
      </header>

      <main className="main">
        <section className="hero">
          <div className="heroLeft">
            <p className="kicker">Creative dev • design systems • interactive UI</p>
            <h1 className="h1">{CONFIG.headline}</h1>
            <p className="sub">{CONFIG.subhead}</p>

            <div className="heroBtns">
              <a className="btn primary" href="#projects">
                View Projects
              </a>
              <a className="btn" href={`mailto:${CONFIG.email}`}>
                Contact
              </a>
            </div>

            <div className="meta">
              <span className="chip">{CONFIG.location}</span>
              <span className="chip">Open to: Design Technologist • Creative Front-End</span>
              <span className="chip">Currently learning: Three.js • motion</span>
            </div>
          </div>

          <div className="heroRight">
            <div className="previewCard">
              <div className="previewTop">
                <div className="dots" aria-hidden>
                  <i />
                  <i />
                  <i />
                </div>
                <div className="previewTitle">Featured</div>
              </div>
              <div className="previewBody">
                <p className="previewHeadline">What I’m building right now</p>
                <ul className="bullets">
                  <li>3D micro-experiments (lighting, camera, materials)</li>
                  <li>Front-end UI components with clean motion</li>
                  <li>Portfolio-ready case studies with visuals</li>
                </ul>
                <p className="previewNote">
                  Tip: Keep projects small, visual, and documented. Recruiters love clarity.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="projects">
          <div className="sectionHead">
            <h2>Projects</h2>
            <p>
              A mix of creative front-end work, learning labs, and systems projects. (You’ll keep shifting
              this toward design + 3D as you build.)
            </p>
          </div>

          <div className="grid">
            {PROJECTS.map((p) => (
              <article key={p.title} className={cx("card", p.featured && "featured")}>
                <div className="cardTop">
                  <h3>{p.title}</h3>
                  {p.featured ? <span className="badge">Featured</span> : null}
                </div>
                <p className="muted">{p.tagline}</p>

                <div className="pillRow" aria-label="Tech stack">
                  {p.stack.map((s) => (
                    <span key={s} className="pill">
                      {s}
                    </span>
                  ))}
                </div>

                <ul className="bullets">
                  {p.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>

                <div className="linkRow">
                  {p.links.map((l) => (
                    <a key={l.href} className="link" href={l.href} target="_blank" rel="noreferrer">
                      {l.label} →
                    </a>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="skills">
          <div className="sectionHead">
            <h2>Skills</h2>
            <p>Built for creative front-end, with a systems backbone.</p>
          </div>

          <div className="grid">
            <div className="card">
              <h3>Creative Front-End</h3>
              <div className="pillRow">
                {SKILLS.creativeDev.map((s) => (
                  <span key={s} className="pill">
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <div className="card">
              <h3>Motion / 3D</h3>
              <div className="pillRow">
                {SKILLS.motion3d.map((s) => (
                  <span key={s} className="pill">
                    {s}
                  </span>
                ))}
              </div>
              <p className="muted" style={{ marginTop: 10 }}>
                I’m intentionally building small, visual “sketches” and documenting what I learn.
              </p>
            </div>

            <div className="card">
              <h3>Design</h3>
              <div className="pillRow">
                {SKILLS.design.map((s) => (
                  <span key={s} className="pill">
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <div className="card">
              <h3>Systems (supporting skillset)</h3>
              <div className="pillRow">
                {SKILLS.systems.map((s) => (
                  <span key={s} className="pill">
                    {s}
                  </span>
                ))}
              </div>
              <p className="muted" style={{ marginTop: 10 }}>
                Helpful for reliability, automation, and shipping work consistently.
              </p>
            </div>
          </div>
        </section>

        <section className="section" id="about">
          <div className="sectionHead">
            <h2>About</h2>
            <p>How I work and what I’m aiming at next.</p>
          </div>

          <div className="grid">
            <div className="card">
              <h3>My focus</h3>
              <ul className="bullets">
                <li>Build clean UI with strong typography and layout.</li>
                <li>Add motion thoughtfully (not “extra,” but purposeful).</li>
                <li>Grow into 3D/web experiences (Three.js) by shipping small demos weekly.</li>
              </ul>
            </div>

            <div className="card">
              <h3>What I’m looking for</h3>
              <ul className="bullets">
                <li>Design Technologist / Creative Developer</li>
                <li>Front-End roles with design sensitivity</li>
                <li>Teams building interactive experiences or design systems</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="section" id="contact">
          <div className="sectionHead">
            <h2>Contact</h2>
            <p>Let’s build something visual and memorable.</p>
          </div>

          <div className="grid">
            <div className="card">
              <h3>Links</h3>
              <div className="linkGrid">
                <a className="btn primary" href={`mailto:${CONFIG.email}`}>
                  Email
                </a>
                <a className="btn" href={CONFIG.linkedin} target="_blank" rel="noreferrer">
                  LinkedIn
                </a>
                <a className="btn" href={CONFIG.github} target="_blank" rel="noreferrer">
                  GitHub
                </a>
              </div>
              <p className="muted" style={{ marginTop: 10 }}>
                Want this to feel more “designer”? Next step: swap the hero card for a canvas / shader /
                Three.js preview.
              </p>
            </div>

            <div className="card">
              <h3>One-line pitch</h3>
              <p className="muted">
                I’m a design-first builder creating polished front-end experiences, learning motion + 3D,
                and shipping visible projects weekly.
              </p>
            </div>
          </div>
        </section>

        <footer className="footer">
          <span>© {new Date().getFullYear()} {CONFIG.name}</span>
          <span className="dot" aria-hidden>•</span>
          <span className="muted">Built with React + Vite</span>
        </footer>
      </main>
    </div>
  );
}

