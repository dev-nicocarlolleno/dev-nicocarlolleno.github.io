import { profile, projects, skills } from '../content/profile'

export function Home() {
  return (
    <>
      <section className="hero">
        <p className="eyebrow">{profile.location}</p>
        <h1>{profile.name}</h1>
        <p className="lead">{profile.title}</p>
        {profile.summary.map((p) => (
          <p key={p.slice(0, 20)}>{p}</p>
        ))}
        <div className="actions">
          <a className="button" href="#projects">
            See my projects
          </a>
          <a className="button ghost" href={profile.links.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a className="button ghost" href={profile.links.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
        </div>
      </section>

      <section id="projects" aria-labelledby="projects-title">
        <h2 id="projects-title">Projects</h2>
        <p className="muted">
          Working systems with public code. Each one has a README, a one-command local setup with
          fake data, tests and CI.
        </p>
        <div className="grid">
          {projects.map((p) => (
            <article key={p.name} className="card">
              <span className={`status status-${p.status.replace(' ', '-').toLowerCase()}`}>{p.status}</span>
              <h3>{p.name}</h3>
              <p>{p.description}</p>
              <ul className="highlights">
                {p.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
              <ul className="tags" aria-label="Stack">
                {p.stack.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
              {(p.repo || p.demo) && (
                <div className="links">
                  {p.repo && (
                    <a href={p.repo} target="_blank" rel="noreferrer">
                      Code →
                    </a>
                  )}
                  {p.demo && (
                    <a href={p.demo} target="_blank" rel="noreferrer">
                      Live demo →
                    </a>
                  )}
                </div>
              )}
            </article>
          ))}
        </div>
      </section>

      <section id="skills" aria-labelledby="skills-title">
        <h2 id="skills-title">Skills</h2>
        <div className="skills">
          {skills.map((s) => (
            <div key={s.group}>
              <h3>{s.group}</h3>
              <ul className="tags">
                {s.items.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" aria-labelledby="contact-title">
        <h2 id="contact-title">Contact</h2>
        <p>
          Open to full-stack roles with a backend focus. The best way to reach me is{' '}
          <a href={profile.links.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          .
        </p>
      </section>
    </>
  )
}
