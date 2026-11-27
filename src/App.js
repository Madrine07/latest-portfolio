import React, { useEffect, useState } from "react";
import { FaGithub, FaLinkedin, FaEnvelope, FaWhatsapp, FaBars, FaTimes, FaArrowRight, FaDownload } from "react-icons/fa";
import me from "./images/me.jpg";
import expo from "./images/expo.jpg";
import dina from "./images/dina.jpg";
import book from "./images/book.jpg";
import brand from "./images/brand.jpg";
import "./App.css";

const LINKS = {
  github: "https://github.com/Madrine07",
  linkedin: "https://www.linkedin.com/in/madrine-denla-nansimbi-7192132b9/",
  email: "denladunamis@gmail.com",
  phone: "+256 760 956 767",
  whatsapp: "https://wa.me/256760956767",
};

const projects = [
  { title: "NLP Feedback Classification", tag: "Capstone", stat: ["22,641 reviews", "7 models", "97% F1"],
    text: "Classifies customer reviews by sentiment and complaint type. I helped prepare the data and compared seven machine learning and NLP models, with LightGBM performing best on complaint categories.",
    tech: ["Python", "Machine Learning", "NLP"], links: [["Live dashboard", "/nlp-dashboard.html"], ["GitHub", "https://github.com/Madrine07/nlp-feedback-capstone"]] },
  { title: "TalentLens", tag: "Hackathon winner", img: expo,
    text: "A recruitment platform built with team Code Titans for Donswift, a Ugandan recruitment company. Recruiters get weighted skill matching, hidden-gem flags and a blind mode. Candidates can apply with or without a CV and take a skills challenge.",
    tech: ["Next.js", "Tailwind", "MySQL"], links: [] },
  { title: "Dina Apartments", tag: "Client website", img: dina,
    text: "A website for a serviced apartment business where guests can explore the units, make bookings and send feedback, with an admin side to manage it all.",
    tech: ["React", "Flask", "Python"], links: [["Live site", "https://dina-apartments.com/"]] },
  { title: "Club OS", tag: "Full-stack", stat: ["Admin panel", "Mobile app"],
    text: "Club OS, where OS stands for operating system, is a planning app for running a club's activities. It has a Laravel and Filament admin backend, a Flutter mobile app and a PostgreSQL database. Any club can take it on.",
    tech: ["Laravel", "Filament", "Flutter", "PostgreSQL"], links: [] },
  { title: "SACCO OS", tag: "Full-stack", stat: ["Admin dashboard", "Mobile app"],
    text: "A management system for a SACCO (savings and credit cooperative), where OS stands for operating system. It has a Laravel and Filament admin dashboard, a Flutter app and a PostgreSQL database.",
    tech: ["Laravel", "Filament", "Flutter", "PostgreSQL", "Docker"], links: [] },
];

const more = [
  { title: "Book Management System", text: "A React app to add, edit and delete books.", img: book, href: "https://github.com/Madrine07/Book-management-system" },
  { title: "Brand design", text: "Letterhead and branding work for a small business.", img: brand },
];

const skills = [
  ["Languages", ["Python", "JavaScript", "PHP", "Dart", "SQL", "HTML", "CSS"]],
  ["Frameworks", ["React", "Laravel", "Filament", "Flask", "FastAPI", "Flutter"]],
  ["Databases", ["PostgreSQL", "MySQL", "Database design"]],
  ["AI & Data", ["Machine learning", "NLP", "Sentiment analysis", "Data analysis"]],
  ["Tools", ["Git & GitHub", "Docker", "Postman", "REST APIs", "Deployment"]],
];

const jobs = [
  { role: "Graduate Trainee, Software Development", org: "ShiftDecoder Limited", when: "Aug 2026 to Present",
    pts: ["Build web-based software for a company working across technology, research and business automation.", "Work on backend code, databases and API integrations.", "Explore how AI and automation can take repetitive work off people's plates."] },
  { role: "Software Development Intern", org: "ShiftDecoder Limited", when: "Jun to Aug 2026", pts: ["Joined as an intern and was kept on as a Graduate Trainee."] },
  { role: "Night and Weekend Manager", org: "Dina Apartments", when: "Operations",
    pts: ["Ran evening and weekend operations, often on my own and fully responsible for the property.", "Handled guest requests and kept day-to-day activities running smoothly."] },
];

function Section({ id, label, title, children }) {
  return (
    <section id={id} className="sec reveal">
      <p className="eyebrow">{label}</p>
      <h2>{title}</h2>
      {children}
    </section>
  );
}

export default function App() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && e.target.classList.add("in")), { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  const nav = [["about", "About"], ["experience", "Experience"], ["projects", "Projects"], ["skills", "Skills"], ["contact", "Contact"]];

  return (
    <>
      <header className="nav">
        <a href="#top" className="brand">Madrine<span>.</span></a>
        <nav className={open ? "open" : ""}>
          {nav.map(([id, t]) => <a key={id} href={"#" + id} onClick={() => setOpen(false)}>{t}</a>)}
          <a className="btn small" href="/Madrine-CV.pdf" download>CV</a>
        </nav>
        <button className="burger" aria-label="Menu" onClick={() => setOpen(!open)}>{open ? <FaTimes /> : <FaBars />}</button>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-text">
            <p className="pill">Open to junior software and AI/data roles</p>
            <h1>Hi, I'm Madrine. I build <em>practical software</em> and I'm growing into AI.</h1>
            <p className="lead">Software developer from Kampala. I work with Python, React and Laravel, and I like turning real business problems into tools people actually use.</p>
            <div className="cta">
              <a className="btn" href="#projects">View my work <FaArrowRight /></a>
              <a className="btn ghost" href="/Madrine-CV.pdf" download><FaDownload /> Download CV</a>
            </div>
            <div className="stats">
              <div><b>ShiftDecoder</b><span>Graduate Trainee</span></div>
              <div><b>22,641</b><span>reviews analysed</span></div>
              <div><b>Hackathon</b><span>winner, TalentLens</span></div>
            </div>
          </div>
          <div className="hero-photo"><div className="ring"><img src={me} alt="Madrine Denla Nansimbi" /></div></div>
        </section>

        <Section id="about" label="About" title="A developer who likes building things that work">
          <div className="about">
            <figure><img src={expo} alt="Presenting TalentLens at the WITU Career Expo 2026" /><figcaption>Presenting TalentLens at the WITU Career Expo 2026</figcaption></figure>
            <div>
              <p>I have a Diploma in Computer Science from the Women's Institute of Technology and Innovation (WITU) and I'm now studying for an Associate Degree at University of the People.</p>
              <p>At ShiftDecoder I work on web systems, databases and API integrations. Outside work I build full-stack apps, and my capstone taught me how to turn messy text data into something a business can act on.</p>
              <p>I learn best by building, and I'm aiming to specialise in AI, machine learning and data.</p>
            </div>
          </div>
        </Section>

        <Section id="experience" label="Experience" title="Where I've worked">
          <div className="timeline">
            {jobs.map((j) => (
              <div className="job" key={j.role + j.when}>
                <div className="dot" />
                <h3>{j.role}</h3>
                <p className="meta">{j.org} · {j.when}</p>
                <ul>{j.pts.map((p) => <li key={p}>{p}</li>)}</ul>
              </div>
            ))}
          </div>
        </Section>

        <Section id="projects" label="Projects" title="Selected work">
          <div className="grid">
            {projects.map((p) => (
              <article className="card" key={p.title}>
                <div className="visual">
                  {p.img ? <img src={p.img} alt={p.title} /> : <div className="statbox">{p.stat.map((s) => <span key={s}>{s}</span>)}</div>}
                  <span className="tag">{p.tag}</span>
                </div>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
                <div className="chips">{p.tech.map((t) => <span key={t}>{t}</span>)}</div>
                {p.links.length > 0 && <div className="links">{p.links.map(([t, h]) => <a key={t} href={h} target="_blank" rel="noreferrer">{t} <FaArrowRight /></a>)}</div>}
              </article>
            ))}
          </div>
          <p className="note">More of my work at ShiftDecoder isn't public yet.</p>
          <h3 className="sub">More work</h3>
          <div className="grid small">
            {more.map((m) => (
              <article className="card row" key={m.title}>
                <img src={m.img} alt={m.title} />
                <div><h3>{m.title}</h3><p>{m.text}</p>{m.href && <div className="links"><a href={m.href} target="_blank" rel="noreferrer">GitHub <FaArrowRight /></a></div>}</div>
              </article>
            ))}
            <article className="card row building"><div><h3>Currently building</h3><p>Small personal tools I'm adding here as I go. Check back soon.</p></div></article>
          </div>
        </Section>

        <Section id="skills" label="Skills" title="What I work with">
          <div className="skills">
            {skills.map(([g, items]) => (
              <div className="skill" key={g}><h3>{g}</h3><div className="chips">{items.map((i) => <span key={i}>{i}</span>)}</div></div>
            ))}
          </div>
          <div className="edu">
            <div><h3>Associate Degree, Computer Science</h3><p>University of the People · In progress</p></div>
            <div><h3>Diploma, Computer Science</h3><p>Women's Institute of Technology and Innovation · Completed Aug 2026</p></div>
          </div>
        </Section>

        <Section id="contact" label="Contact" title="Let's work together">
          <p className="lead">I'm looking for a junior software or AI/data role where I can keep building and learning. Say hello.</p>
          <div className="cta">
            <a className="btn" href={"mailto:" + LINKS.email}><FaEnvelope /> {LINKS.email}</a>
            <a className="btn ghost" href={LINKS.whatsapp} target="_blank" rel="noreferrer"><FaWhatsapp /> {LINKS.phone}</a>
          </div>
          <div className="social">
            <a href={LINKS.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedin /></a>
            <a href={LINKS.github} target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub /></a>
          </div>
        </Section>
      </main>
      <footer>© 2026 Madrine Denla Nansimbi · Kampala, Uganda</footer>
    </>
  );
}
