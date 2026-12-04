import { useState } from 'react'
import { ArrowUpRight, ExternalLink, Github } from 'lucide-react'
import { projects } from '../data'
import Reveal from './Reveal'

function ProjectMedia({ src, alt, name, accent }: { src?: string; alt: string; name: string; accent: string }) {
  const [failed, setFailed] = useState(false)
  const initials = name
    .split(' ')
    .map((w) => w[0])
    .slice(0, 2)
    .join('')

  return (
    <div className="project-media">
      {src && !failed ? (
        <img src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} />
      ) : (
        <div className="media-fallback" style={{ background: `radial-gradient(circle at 30% 20%, ${accent}33, transparent 60%), radial-gradient(circle at 80% 85%, ${accent}22, transparent 55%)` }}>
          <span>{initials}</span>
          <small>{name}</small>
        </div>
      )}
    </div>
  )
}

export default function Projects() {
  return (
    <section id="projects">
      <div className="container">
        <Reveal>
          <div className="section-label">Projects</div>
          <h2 className="section-title">Things I built and shipped.</h2>
          <p className="section-intro">
            Four products, in different domains: a multi-tenant clinic SaaS, two learning platforms and a
            virtual tourism app. Three of them have a live link.
          </p>
        </Reveal>

        <div className="projects-grid">
          {projects.map((p, i) => (
            <Reveal key={p.id} delay={0.06 * i}>
              <article className="project">
                <ProjectMedia src={p.image} alt={`${p.name} screenshot`} name={p.name} accent={p.accent} />
                <div className="project-body">
                  <div className="project-kicker">{p.kicker}</div>
                  <div className="project-head">
                    <h3 className="project-name">{p.name}</h3>
                    {p.badge && <span className="badge">{p.badge}</span>}
                  </div>
                  <p className="project-desc">{p.description}</p>
                  <ul className="project-highlights">
                    {p.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                  <div className="tags">
                    {p.stack.map((s) => (
                      <span className="tag" key={s}>
                        {s}
                      </span>
                    ))}
                  </div>
                  <div className="project-links">
                    {p.links.map((l) => (
                      <a
                        key={l.href}
                        className={`link-btn${l.kind === 'live' ? ' primary' : ''}`}
                        href={l.href}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {l.kind === 'live' ? <ExternalLink size={14} /> : <Github size={14} />}
                        {l.label}
                        <ArrowUpRight size={13} />
                      </a>
                    ))}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
