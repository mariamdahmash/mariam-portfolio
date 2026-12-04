import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { ArrowUpRight, Download, Github, Linkedin, MapPin } from 'lucide-react'
import { profile, stats } from '../data'

function useTypewriter(words: string[]) {
  const [index, setIndex] = useState(0)
  const [text, setText] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const word = words[index % words.length]
    const done = text === word
    const speed = deleting ? 32 : done ? 1500 : 62

    const timer = setTimeout(() => {
      if (!deleting) {
        if (done) setDeleting(true)
        else setText(word.slice(0, text.length + 1))
      } else {
        if (text.length === 0) {
          setDeleting(false)
          setIndex((i) => i + 1)
        } else {
          setText(word.slice(0, text.length - 1))
        }
      }
    }, speed)

    return () => clearTimeout(timer)
  }, [text, deleting, index, words])

  return text
}

function Counter({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const [n, setN] = useState(0)

  useEffect(() => {
    if (!inView) return
    let frame = 0
    const steps = 26
    const tick = () => {
      frame += 1
      setN(Math.round((value * frame) / steps))
      if (frame < steps) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  }, [inView, value])

  return <span ref={ref}>{n}</span>
}

export default function Hero() {
  const typed = useTypewriter(profile.roles)

  return (
    <section className="hero" id="top">
      <div className="container">
        <div className="hero-grid">
          <div>
            <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <span className="pill">
                <span className="pill-dot" />
                Open to full-stack roles
              </span>
            </motion.div>

            <motion.h1
              className="hero-title"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08 }}
            >
              Hi, I&apos;m <span className="grad-text">{profile.name}</span>
            </motion.h1>

            <motion.div
              className="hero-role"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              <span>{typed}</span>
              <span className="caret" />
            </motion.div>

            <motion.p
              className="hero-text"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.28 }}
            >
              {profile.tagline}
            </motion.p>

            <motion.div
              className="hero-actions"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.36 }}
            >
              <a className="btn btn-primary" href="#projects">
                See my work <ArrowUpRight size={16} />
              </a>
              <a className="btn" href={profile.cv} download>
                <Download size={16} /> Download CV
              </a>
            </motion.div>

            <motion.div
              className="hero-socials"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.46 }}
            >
              <a className="icon-btn" href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                <Github size={18} />
              </a>
              <a className="icon-btn" href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <Linkedin size={18} />
              </a>
              <a className="icon-btn" href={`mailto:${profile.email}`} aria-label="Email">
                <ArrowUpRight size={18} />
              </a>
              <span
                className="icon-btn"
                style={{ width: 'auto', padding: '0 14px', gap: 8, display: 'inline-flex', alignItems: 'center', fontSize: 13, color: 'var(--muted)' }}
              >
                <MapPin size={15} /> {profile.location}
              </span>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            style={{ position: 'relative' }}
          >
            <div className="code-card floating">
              <div className="code-head">
                <span className="dot red" />
                <span className="dot amber" />
                <span className="dot green" />
                <span className="code-file">developer.ts</span>
              </div>
              <pre className="code-body">
                <code>
                  <span className="tok-com">{'// shipped, not just studied'}</span>
                  {'\n'}
                  <span className="tok-key">const</span> engineer = {'{'}
                  {'\n'}  name: <span className="tok-str">'Mariam Khaled'</span>,
                  {'\n'}  role: <span className="tok-str">'Full-Stack Developer'</span>,
                  {'\n'}  stack: [<span className="tok-str">'React'</span>, <span className="tok-str">'Node.js'</span>, <span className="tok-str">'TypeScript'</span>],
                  {'\n'}  built: [<span className="tok-str">'SaaS'</span>, <span className="tok-str">'LMS'</span>, <span className="tok-str">'Tourism'</span>],
                  {'\n'}  tenants: <span className="tok-fn">2</span>,
                  {'\n'}  <span className="tok-prop">ships</span>: <span className="tok-key">true</span>,
                  {'\n'}
                  {'}'};
                </code>
              </pre>
            </div>
            <div className="hero-badge">
              <span className="dot green" />
              <span>
                Currently building at <strong>SYM</strong>
              </span>
            </div>
          </motion.div>
        </div>

        <div className="stats">
          {stats.map((s) => (
            <div className="stat" key={s.label}>
              <div className="stat-value">
                <Counter value={s.value} />
                {s.suffix}
              </div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
