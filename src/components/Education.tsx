import { Award, BadgeCheck } from 'lucide-react'
import { activities, certifications, education } from '../data'
import Reveal from './Reveal'

export default function Education() {
  return (
    <section id="education">
      <div className="container">
        <Reveal>
          <div className="section-label">Education</div>
          <h2 className="section-title">Where it started.</h2>
        </Reveal>

        <div className="edu-grid">
          <Reveal>
            <div className="panel">
              <div className="skill-title" style={{ marginBottom: 10 }}>
                <Award size={17} /> Degree
              </div>
              <div className="edu-degree">{education.degree}</div>
              <div className="edu-school">{education.school}</div>
              <div className="edu-meta">{education.period}</div>
              <div className="edu-meta">{education.note}</div>

              <div style={{ marginTop: 26 }}>
                <div className="skill-title" style={{ marginBottom: 6, fontSize: 14 }}>
                  Activities & communities
                </div>
                <div className="activity-row">
                  {activities.map((a) => (
                    <span className="chip" key={a}>
                      {a}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="panel">
              <div className="skill-title" style={{ marginBottom: 4 }}>
                <BadgeCheck size={17} /> Certifications & training
              </div>
              <ul className="cert-list">
                {certifications.map((c) => (
                  <li key={c.title}>
                    <BadgeCheck size={15} className="cert-icon" />
                    <div>
                      <div className="cert-title">{c.title}</div>
                      <div className="cert-issuer">{c.issuer}</div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
