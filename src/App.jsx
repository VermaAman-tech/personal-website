import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiGithub, FiLinkedin, FiFileText, FiAward, FiArrowUpRight } from 'react-icons/fi';
import { profile, stats, about, honors, publications, experience, research, teaching, education } from './data';

const base = import.meta.env.BASE_URL;

const fade = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
};

function Section({ id, kicker, title, children }) {
  return (
    <motion.section id={id} className="section" initial="hidden" whileInView="show" viewport={{ once: true, margin: '-80px' }} variants={fade}>
      <div className="section-head">
        <span className="kicker">{kicker}</span>
        <h2>{title}</h2>
      </div>
      {children}
    </motion.section>
  );
}

function Authors({ list }) {
  return (
    <p className="authors">
      {list.map((a, i) => (
        <span key={a}>
          {a === 'A. Verma' ? <strong className="me">{a}</strong> : a}
          {i < list.length - 1 ? ', ' : ''}
        </span>
      ))}
    </p>
  );
}

function Bibtex({ text }) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard?.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };
  return (
    <>
      <button type="button" className="bib-btn" onClick={() => setOpen(!open)}>BibTeX</button>
      {open && (
        <div className="bib">
          <button type="button" className="bib-copy" onClick={copy}>{copied ? 'Copied' : 'Copy'}</button>
          <pre>{text}</pre>
        </div>
      )}
    </>
  );
}

export default function App() {
  return (
    <>
      <div className="bg-orbs" aria-hidden="true">
        <span className="orb orb-a" />
        <span className="orb orb-b" />
        <span className="orb orb-c" />
      </div>

      <nav className="nav">
        <a href="#top" className="brand">AV</a>
        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#publications">Publications</a>
          <a href="#experience">Experience</a>
          <a href="#research">Research</a>
          <a href="#honors">Honors</a>
          <a href={base + profile.cv} target="_blank" rel="noreferrer" className="nav-cta">CV</a>
        </div>
      </nav>

      <main id="top">
        <header className="hero">
          <motion.div className="hero-text" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <span className="pill">{profile.role}</span>
            <h1>
              Hi, I'm <span className="grad">{profile.name}</span>
            </h1>
            <p className="lead">{profile.tagline}</p>
            <p className="affil">{profile.affiliation} · Research at INSAIT</p>
            <div className="chips">
              {profile.interests.map((t) => (
                <span key={t} className="chip">{t}</span>
              ))}
            </div>
            <div className="actions">
              <a className="btn primary" href={base + profile.cv} target="_blank" rel="noreferrer"><FiFileText /> CV</a>
              <a className="btn" href={`mailto:${profile.email}`}><FiMail /> Email</a>
              <a className="btn" href={profile.github} target="_blank" rel="noreferrer"><FiGithub /> GitHub</a>
              <a className="btn" href={profile.linkedin} target="_blank" rel="noreferrer"><FiLinkedin /> LinkedIn</a>
            </div>
          </motion.div>

          <motion.div className="hero-photo" initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.1 }}>
            <div className="photo-ring">
              <img src={base + 'profile.jpg'} alt="Aman Verma" />
            </div>
          </motion.div>
        </header>

        <div className="stats">
          {stats.map((s) => (
            <div key={s.label} className="stat">
              <span className="stat-value">{s.value}</span>
              <span className="stat-label">{s.label}</span>
            </div>
          ))}
        </div>

        <Section id="about" kicker="Bio" title="About">
          <div className="about">
            {about.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
          </div>
        </Section>

        <Section id="publications" kicker="Papers" title="Publications">
          <div className="pubs">
            {publications.map((p) => (
              <article key={p.title} className="card pub">
                <div className="pub-top">
                  <span className="venue">{p.venue}</span>
                  {p.status && <span className="status">{p.status}</span>}
                </div>
                <h3>{p.title}</h3>
                <Authors list={p.authors} />
                {p.award && (
                  <p className="award"><FiAward /> {p.award}</p>
                )}
                <p className="summary">{p.summary}</p>
                {(p.links.length > 0 || p.bibtex) && (
                  <div className="links">
                    {p.links.map((l) => (
                      <a key={l.label} href={l.href} target="_blank" rel="noreferrer">{l.label} <FiArrowUpRight /></a>
                    ))}
                    {p.bibtex && <Bibtex text={p.bibtex} />}
                  </div>
                )}
              </article>
            ))}
          </div>
        </Section>

        <Section id="experience" kicker="Where I've worked" title="Experience">
          <div className="timeline">
            {experience.map((e) => (
              <div key={e.org} className="tl-item">
                <span className="tl-dot" />
                <div className="card tl-card">
                  <div className="tl-head">
                    <div>
                      <h3>{e.role}</h3>
                      <p className="org">{e.org}</p>
                    </div>
                    <span className="date">{e.date}</span>
                  </div>
                  {e.note && <p className="note">{e.note}</p>}
                  <ul>
                    {e.points.map((pt) => <li key={pt}>{pt}</li>)}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section id="research" kicker="More work" title="Research and Projects">
          <div className="grid">
            {research.map((r) => (
              <article key={r.title} className="card proj">
                <span className="date">{r.date}</span>
                <h3>{r.title}</h3>
                <p className="org">{r.org}</p>
                <p className="summary">{r.text}</p>
                <div className="tags">
                  {r.tags.map((t) => <span key={t} className="tag">{t}</span>)}
                </div>
                {r.href && (
                  <a className="proj-link" href={r.href} target="_blank" rel="noreferrer">Code <FiArrowUpRight /></a>
                )}
              </article>
            ))}
          </div>
        </Section>

        <Section id="honors" kicker="Recognition" title="Honors and Awards">
          <ul className="honors">
            {honors.map((h) => (
              <li key={h.title}>
                <span className="honor-date">{h.date}</span>
                <div>
                  <strong>{h.title}</strong>
                  <span>{h.where}</span>
                </div>
              </li>
            ))}
          </ul>
        </Section>

        <div className="two-col">
          <Section id="education" kicker="Academics" title="Education">
            <div className="card">
              <div className="tl-head">
                <div>
                  <h3>{education.school}</h3>
                  <p className="org">{education.degree}</p>
                </div>
                <span className="date">{education.date}</span>
              </div>
              <div className="tags">
                {education.facts.map((f) => <span key={f} className="tag strong">{f}</span>)}
              </div>
            </div>
          </Section>

          <Section id="teaching" kicker="Giving back" title="Teaching and Mentoring">
            <ul className="teach">
              {teaching.map((t) => (
                <li key={t.what}>
                  <div>
                    <strong>{t.role}</strong>
                    <span>{t.what}</span>
                  </div>
                  <span className="date">{t.date}</span>
                </li>
              ))}
            </ul>
          </Section>
        </div>

      </main>

      <footer className="footer">
        <span>© 2026 Aman Verma</span>
        <div>
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><FiGithub /></a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><FiLinkedin /></a>
          <a href={`mailto:${profile.email}`} aria-label="Email"><FiMail /></a>
        </div>
      </footer>
    </>
  );
}
