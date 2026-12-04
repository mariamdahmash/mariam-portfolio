import { experience, profile } from '../data'
import Reveal from './Reveal'

export default function Experience() {
  return (
    <section id="about">
      <div className="container">
        <div className="about-grid">
          <div>
            <Reveal>
              <div className="section-label">About</div>
              <h2 className="section-title">
                Full-stack, from the database
                <br />
                to the pixel.
              </h2>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="about-text" style={{ marginTop: 22 }}>
                <p>{profile.summary}</p>
                <p>
                  I like products that have to actually run: multi-tenant data, payments, real-time updates,
                  and an interface a non-technical person can use without being taught. That is the work I keep
                  coming back to.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.14}>
              <div className="tags" style={{ marginTop: 22 }}>
                {['React', 'Next.js', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'MySQL', 'Socket.IO'].map((t) => (
                  <span className="tag" key={t}>
                    {t}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>

          <div id="experience">
            <Reveal>
              <div className="section-label">Experience</div>
            </Reveal>
            <div className="timeline">
              {experience.map((item, i) => (
                <Reveal key={item.company + item.role} delay={0.06 * i}>
                  <div className="tl-item">
                    <span className={`tl-dot${item.current ? ' live' : ''}`} />
                    <div className="tl-top">
                      <span className="tl-role">{item.role}</span>
                      <span className="tl-period">{item.period}</span>
                    </div>
                    <div className="tl-company">
                      {item.company} <span>· {item.meta}</span>
                    </div>
                    <ul className="tl-bullets">
                      {item.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                    <div className="tags">
                      {item.stack.map((s) => (
                        <span className="tag" key={s}>
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
