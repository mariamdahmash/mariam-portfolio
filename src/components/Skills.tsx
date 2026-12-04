import { Cloud, Code2, Server, Sparkles, Wrench } from 'lucide-react'
import { skillGroups } from '../data'
import Reveal from './Reveal'

const icons = [Code2, Server, Sparkles, Wrench, Cloud]

export default function Skills() {
  return (
    <section id="skills">
      <div className="container">
        <Reveal>
          <div className="section-label">Skills</div>
          <h2 className="section-title">The stack I work in.</h2>
          <p className="section-intro">
            Frontend and backend are my core. Cloud and DevOps are working knowledge: I have used Docker,
            Kubernetes and Terraform with AWS on university projects and in my DevOps coursework, but my
            day-to-day is application development.
          </p>
        </Reveal>

        <div className="skills-grid">
          {skillGroups.map((g, i) => {
            const Icon = icons[i % icons.length]
            return (
              <Reveal key={g.title} delay={0.05 * i}>
                <div className="skill-card">
                  <div className="skill-title">
                    <Icon size={17} />
                    {g.title}
                  </div>
                  <div className="chips">
                    {g.items.map((item) => (
                      <span className="chip" key={item}>
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
