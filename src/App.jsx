import { useEffect, useRef, useState } from "react";
import "./App.css";
import Character, { OUTFITS, isAvailable } from "./components/Character";
import htmlLogo from "./assets/skills/html.svg";
import cssLogo from "./assets/skills/css.svg";
import jsLogo from "./assets/skills/javascript.svg";
import reactLogo from "./assets/skills/react.svg";
import pythonLogo from "./assets/skills/python.svg";
import fastapiLogo from "./assets/skills/fastapi.svg";
import gitLogo from "./assets/skills/git.svg";
import figmaLogo from "./assets/skills/figma.svg";
import sqlLogo from "./assets/skills/sql.svg";
import djangoLogo from "./assets/skills/django.svg";

const EMAIL = "sawpyaesone196@gmail.com";
const GITHUB = "https://github.com/sonnyboiz";
const NAV = [["home", "Home"], ["about", "About"], ["skills", "Skills"], ["projects", "Projects"], ["experience", "Experience"], ["contact", "Contact"]];

// EDIT: project copy and tech lists are placeholders — replace with your own.
const projects = [
  { id: 1, title: "This Portfolio", category: "Web App", color: "#c6ff3d", cover: "/covers/portfolio.svg", href: "/projects/this-portfolio/index.html", desc: "The earlier version of this site, built with React and Vite.", tech: ["React", "Vite", "CSS"] },
  { id: 2, title: "Coffee Shop Site", category: "Website", color: "#ff6b35", cover: "/covers/coffee.svg", href: "/projects/coffee-shop/index.html", desc: "A website concept for a coffee shop. Replace with your own description.", tech: ["HTML", "CSS", "JavaScript"] },
  { id: 3, title: "Habit Tracker", category: "Web App", color: "#7c3aed", cover: "/covers/habit.svg", href: "/projects/habit-tracker/index.html", desc: "A small app for tracking daily habits. Replace with your own description.", tech: ["HTML", "CSS", "JavaScript"] },
  { id: 4, title: "Band Landing Page", category: "Landing Page", color: "#38bdf8", cover: "/covers/band.svg", href: "/projects/band-landing/index.html", desc: "A landing page concept for a band. Replace with your own description.", tech: ["HTML", "CSS", "JavaScript"] },
  { id: 5, title: "Claude Idea Lab", category: "Built with Claude", color: "#f472b6", cover: "/covers/idea-lab.svg", href: "/projects/claude-idea-lab/index.html", desc: "An idea playground built together with Claude. Replace with your own description.", tech: ["HTML", "CSS", "JavaScript"] },
];
const LOGOS = { HTML: htmlLogo, CSS: cssLogo, JavaScript: jsLogo, React: reactLogo, Python: pythonLogo, Django: djangoLogo, SQL: sqlLogo, FastAPI: fastapiLogo, Git: gitLogo, Figma: figmaLogo };
// EDIT: categories and notes are placeholders; no proficiency levels are claimed.
const skillGroups = [
  { name: "Frontend", note: "Interfaces that feel good to use.", items: ["HTML", "CSS", "JavaScript", "React"] },
  { name: "Backend", note: "Learning how apps work behind the scenes.", items: ["Python", "Django", "FastAPI", "SQL"] },
  { name: "Programming", note: "Python first, JavaScript close behind.", items: ["Python", "JavaScript", "SQL"] },
  { name: "Design", note: "Sketching ideas before building them.", items: ["Figma"] },
  { name: "Tools", note: "Version control and everyday workflow.", items: ["Git"] },
];
// EDIT: replace placeholders (marked "Add") with real entries.
const timeline = [
  { year: "2026", title: "Digital Technology Innovation", where: "Kasem Bundit University", text: "Studying software development, backend and creative tech." },
  { year: "20—", title: "Add: Internship", where: "Company name", text: "Describe what you built and learned." },
  { year: "20—", title: "Add: Competition", where: "Event name", text: "Describe the challenge and the result." },
  { year: "20—", title: "Add: Achievement", where: "Where it happened", text: "A short line about why it mattered." },
];

function Loader({ pct, done }) {
  return (
    <div className={"loader" + (done ? " done" : "")} aria-hidden={done}>
      <p className="loader-word">POFOLIO</p>
      <div className="loader-bar"><span style={{ width: pct + "%" }} /></div>
      <p className="loader-pct">{String(pct).padStart(3, "0")}</p>
    </div>
  );
}

function Letters({ text }) {
  const n = text.length;
  return text.split("").map((ch, i) => {
    const u = n > 1 ? (i / (n - 1)) * 2 - 1 : 0;
    return <b key={i} style={{ "--u": u.toFixed(3), "--a": Math.abs(u).toFixed(3) }}>{ch}</b>;
  });
}

function Hero({ ready, cfg, setCfg, hint, sec }) {
  const toggle = (k) => setCfg((c) => ({ ...c, [k]: !c[k] }));
  return (
    <section id="home" className={"hero" + (ready ? " go" : "")}>
      <div className="word w-create" aria-hidden="true"><span><i><Letters text="Create." /></i></span></div>
      <div className="word w-explore" aria-hidden="true"><span><i><Letters text="Explore" /></i></span></div>
      <div className="word w-build" aria-hidden="true"><span><i><Letters text="Build" /></i></span></div>
      <h1 className="sr">Create. Build. Explore. — Aung Pyae Sone</h1>
      <div className="ring" aria-hidden="true" />
      <div className="sphere" aria-hidden="true" />
      <div className="hero-char"><div className="bend"><Character {...cfg} /></div></div>
      <div className="hero-copy">
        <p>Turning ideas into<br /><b>real digital experiences.</b></p>
        <a className="btn dark mag" href="#projects">Explore My Work <span className="arrow">↗</span></a>
      </div>
      <aside className="glass custom" aria-label="Customize character">
        <p>Customize <i /></p>
        <div className="row">
          <button className={"round" + (cfg.glasses ? " on" : "")} aria-pressed={cfg.glasses} disabled={!isAvailable(cfg, "glasses", !cfg.glasses)} onClick={() => toggle("glasses")} aria-label="Toggle glasses" title="Glasses">
            <svg viewBox="0 0 24 24"><path d="M2 9h8v5a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3zM14 9h8v5a3 3 0 0 1-3 3h-2a3 3 0 0 1-3-3zM10 10h4" fill="currentColor" /></svg>
          </button>
          <button className={"round" + (cfg.cap ? " on" : "")} aria-pressed={cfg.cap} disabled={!isAvailable(cfg, "cap", !cfg.cap)} onClick={() => toggle("cap")} aria-label="Toggle cap" title="Cap">
            <svg viewBox="0 0 24 24"><path d="M4 16c0-6 4-9 8-9s8 3 8 9zM3 17h18c-1 2-4 3-9 3s-8-1-9-3z" fill="currentColor" /></svg>
          </button>
        </div>
        <div className="row sw" role="group" aria-label="Outfit color">
          {Object.entries(OUTFITS).map(([k, v]) => (
            <button key={k} className={"swatch" + (cfg.outfit === k ? " on" : "")} style={{ background: v.swatch }} aria-label={k + " outfit"} aria-pressed={cfg.outfit === k} disabled={!isAvailable(cfg, "outfit", k)} onClick={() => setCfg((c) => ({ ...c, outfit: k }))} />
          ))}
        </div>
      </aside>
      <p className={"glass hint" + (hint ? " show" : "")} aria-hidden={!hint}>Try the customizer ↑</p>
      <a className="glass scroll-cue" href="#about">✦ Scroll to explore</a>
      <p className="counter"><b>{String(sec + 1).padStart(2, "0")}</b> / 06</p>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="about">
      <div className="bg-word" aria-hidden="true">PIXELS</div>
      <h2 className="big rv">The person<br />behind <em>the pixels.</em></h2>
      <figure className="orb-photo rv"><img src="/photos/friendly.jpg" alt="Sonny smiling at the camera from under a green umbrella" loading="lazy" /></figure>
      <div className="glass panel p1 rv"><h3>Hey, I'm Sonny</h3><p>A university student and aspiring software developer who likes building things that solve real problems.</p></div>
      <div className="glass panel p2 rv"><h3>Background</h3><p>Studying Digital Technology Innovation at Kasem Bundit University, exploring different areas of software development.</p></div>
      <div className="glass panel p3 rv"><h3>Approach</h3><p>The best way to learn is to build, break it, and fix it. Serious about the work, not about myself.</p></div>
      <div className="glass panel p4 rv"><h3>Interests &amp; learning</h3><p>Python and backend, cybersecurity, networking and creative tech.</p></div>
      <figure className="sport rv"><img src="/photos/sport.png" alt="Sonny mid-stride in a running pose at sunset, next to a roundabout sign" loading="lazy" /><figcaption>Plot twist: I sprint too. I love loops in code and in real life.</figcaption></figure>
    </section>
  );
}

function Skills() {
  const [a, setA] = useState(0);
  const g = skillGroups[a];
  return (
    <section id="skills" className="skills">
      <h2 className="big rv">Tools of<br /><em>the trade.</em></h2>
      <div className="skills-wrap">
        <ul className="cats" role="tablist" aria-label="Skill categories">
          {skillGroups.map((s, i) => (
            <li key={s.name}><button role="tab" aria-selected={i === a} className={i === a ? "on" : ""} onMouseEnter={() => setA(i)} onFocus={() => setA(i)} onClick={() => setA(i)}>{s.name}</button></li>
          ))}
        </ul>
        <div className="orbit-skills" key={g.name}>
          <div className="plane">
            <div className="spin">
              {g.items.map((n, i) => (
                <div className="slot" key={n} style={{ "--a": (360 / g.items.length) * i + "deg" }}>
                  <div className="chip" style={{ "--d": -(i / g.items.length) * 40 + "s" }}><img src={LOGOS[n]} alt="" /><span>{n}</span></div>
                </div>
              ))}
            </div>
            <div className="glass core"><b>{g.name}</b><span>{g.note}</span></div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Detail({ p, onClose }) {
  useEffect(() => {
    const k = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [onClose]);
  return (
    <div className="detail" role="dialog" aria-modal="true" aria-label={p.title}>
      <button className="close mag" onClick={onClose} aria-label="Close project">✕</button>
      <h3 className="detail-title">{p.title}</h3>
      <div className="detail-img" style={{ background: p.color }}><img src={p.cover} alt={p.title + " preview"} /></div>
      <div className="glass detail-info">
        <p className="kicker">{p.category}</p>
        <p>{p.desc}</p>
        <ul className="tags">{p.tech.map((t) => <li key={t}>{t}</li>)}</ul>
        <div className="links">
          <a className="btn dark mag" href={p.href}>Live demo <span className="arrow">↗</span></a>
          <a className="btn ghost mag" href={GITHUB} target="_blank" rel="noreferrer">Source code</a>
        </div>
      </div>
    </div>
  );
}

function Projects() {
  const ref = useRef(null);
  const [pos, setPos] = useState(0);
  const [open, setOpen] = useState(null);
  const N = projects.length;
  useEffect(() => {
    const f = () => {
      const el = ref.current;
      const span = el.offsetHeight - window.innerHeight;
      const p = Math.min(1, Math.max(0, -el.getBoundingClientRect().top / span));
      setPos(+(p * (N - 1)).toFixed(3));
    };
    f();
    window.addEventListener("scroll", f, { passive: true });
    window.addEventListener("resize", f);
    return () => { window.removeEventListener("scroll", f); window.removeEventListener("resize", f); };
  }, [N]);
  const go = (i) => {
    const el = ref.current;
    const span = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + (Math.max(0, Math.min(N - 1, i)) / (N - 1)) * span, behavior: "smooth" });
  };
  const act = Math.round(pos);
  const cur = projects[act];
  return (
    <section id="projects" className="projects" ref={ref}>
      <div className="stage">
        <h2 className="big small">Selected<br /><em>work.</em></h2>
        <div className="ellipse" aria-hidden="true" />
        <ul className="orbit" aria-label="Projects">
          {projects.map((p, i) => {
            const d = (((i - pos + N / 2) % N) + N) % N - N / 2;
            const ang = (d * 2 * Math.PI) / N;
            const s = Math.sin(ang), c = Math.cos(ang), k = (c + 1) / 2;
            return (
              <li key={p.id} style={{ transform: `translate(-50%,-50%) translate(calc(var(--rx) * ${s.toFixed(3)}), calc(var(--ry) * ${c.toFixed(3)})) scale(${(0.5 + 0.5 * k).toFixed(3)})`, opacity: 0.3 + 0.7 * k, zIndex: Math.round(c * 10) + 10 }}>
                <button className={"thumb" + (i === act ? " active" : "")} style={{ background: p.color }} onClick={() => (i === act ? setOpen(p) : go(i))} aria-label={(i === act ? "Open " : "Focus ") + p.title}>
                  <img src={p.cover} alt="" loading="lazy" />
                </button>
              </li>
            );
          })}
        </ul>
        <div className="proj-info">
          <p className="kicker">{String(act + 1).padStart(2, "0")} / {String(N).padStart(2, "0")} · {cur.category}</p>
          <h3>{cur.title}</h3>
          <div className="proj-ctl">
            <button className="round mag" onClick={() => go(act - 1)} aria-label="Previous project">←</button>
            <button className="btn dark mag" onClick={() => setOpen(cur)}>View project <span className="arrow">↗</span></button>
            <button className="round mag" onClick={() => go(act + 1)} aria-label="Next project">→</button>
          </div>
        </div>
      </div>
      {open && <Detail p={open} onClose={() => setOpen(null)} />}
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="experience">
      <h2 className="big rv">The<br /><em>journey.</em></h2>
      <ol className="tl">
        {timeline.map((t, i) => (
          <li key={i} className="rv" style={{ "--i": i }}>
            <span className="yr">{t.year}</span>
            <div className="glass panel"><h3>{t.title}</h3><p className="where">{t.where}</p><p>{t.text}</p></div>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Contact({ cfg }) {
  return (
    <section id="contact" className="contact">
      <div className="bg-word" aria-hidden="true">HELLO</div>
      <div className="mini"><Character {...cfg} /></div>
      <h2 className="big rv">Let's make<br />something <em>impossible.</em></h2>
      <div className="glass panel cta rv">
        <p>Have a project in mind, or just want to say hi?</p>
        <a className="btn dark mag" href={"mailto:" + EMAIL}>{EMAIL} <span className="arrow">↗</span></a>
        <a className="btn ghost mag" href={GITHUB} target="_blank" rel="noreferrer">GitHub</a>
      </div>
      <p className="foot">© 2026 Aung Pyae Sone · POFOLIO</p>
    </section>
  );
}

export default function App() {
  const [pct, setPct] = useState(0);
  const [ready, setReady] = useState(false);
  const [menu, setMenu] = useState(false);
  const [sec, setSec] = useState(0);
  const [hint, setHint] = useState(false);
  const [cfg, setCfg] = useState({ glasses: true, cap: false, outfit: "charcoal" });
  const cursor = useRef(null);

  useEffect(() => {
    let v = 0;
    const t = setInterval(() => {
      v = Math.min(100, v + 4 + Math.random() * 8);
      setPct(Math.round(v));
      if (v >= 100) { clearInterval(t); setTimeout(() => setReady(true), 350); }
    }, 90);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    if (!ready) return;
    const a = setTimeout(() => setHint(true), 3500);
    const b = setTimeout(() => setHint(false), 9000);
    return () => { clearTimeout(a); clearTimeout(b); };
  }, [ready]);

  useEffect(() => {
    const root = document.documentElement;
    let raf = 0, mag = null, loop = 0, tx = 0, ty = 0, cx = 0, cy = 0;
    const fine = window.matchMedia("(pointer:fine)").matches;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; root.style.setProperty("--sy", window.scrollY.toFixed(1)); }); };
    const onMove = (e) => {
      tx = e.clientX; ty = e.clientY;
      if (calm) return;
      root.style.setProperty("--mx", ((e.clientX / window.innerWidth) * 2 - 1).toFixed(3));
      root.style.setProperty("--my", ((e.clientY / window.innerHeight) * 2 - 1).toFixed(3));
      const m = e.target.closest ? e.target.closest(".mag") : null;
      if (mag && mag !== m) mag.style.transform = "";
      mag = m;
      if (m) { const r = m.getBoundingClientRect(); m.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.22}px,${(e.clientY - r.top - r.height / 2) * 0.3}px)`; }
      if (cursor.current) cursor.current.classList.toggle("big", !!(e.target.closest && e.target.closest("a,button")));
    };
    const tick = () => {
      cx += (tx - cx) * 0.2; cy += (ty - cy) * 0.2;
      if (cursor.current) cursor.current.style.transform = `translate(${cx}px,${cy}px)`;
      loop = requestAnimationFrame(tick);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("mousemove", onMove);
    if (fine && !calm) { document.body.classList.add("has-cursor"); tick(); }
    const rv = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && e.target.classList.add("in")), { threshold: 0.15 });
    document.querySelectorAll(".rv").forEach((n) => rv.observe(n));
    const ids = NAV.map((n) => n[0]);
    const so = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setSec(ids.indexOf(e.target.id))), { rootMargin: "-45% 0px -45% 0px" });
    ids.forEach((id) => so.observe(document.getElementById(id)));
    return () => {
      window.removeEventListener("scroll", onScroll); window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf); cancelAnimationFrame(loop); rv.disconnect(); so.disconnect();
      document.body.classList.remove("has-cursor");
    };
  }, []);

  return (
    <>
      <Loader pct={pct} done={ready} />
      <div className="cursor" ref={cursor} aria-hidden="true" />
      <div className="bg" aria-hidden="true"><i /><i /></div>
      <header className="top">
        <a className="logo mag" href="#home">✦ POFOLIO</a>
        <button className="burger" aria-label="Toggle menu" aria-expanded={menu} onClick={() => setMenu(!menu)}>{menu ? "✕" : "☰"}</button>
        <nav className={"glass" + (menu ? " open" : "")} aria-label="Primary">
          {NAV.map(([id, label], i) => (
            <a key={id} href={"#" + id} className={sec === i ? "on" : ""} aria-current={sec === i ? "true" : undefined} onClick={() => setMenu(false)}>{label}</a>
          ))}
        </nav>
        <a className="glass connect mag" href="#contact">Let's Connect <span>↗</span></a>
      </header>
      <main>
        <Hero ready={ready} cfg={cfg} setCfg={setCfg} hint={hint} sec={sec} />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact cfg={cfg} />
      </main>
    </>
  );
}
