import Nav from './components/Nav'
import Hero from './components/Hero'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Education from './components/Education'
import Contact from './components/Contact'
import Footer from './components/Footer'

const marquee = [
  'React',
  'Next.js',
  'TypeScript',
  'Node.js',
  'Express',
  'MongoDB',
  'MySQL',
  'Socket.IO',
  'Tailwind CSS',
  'REST APIs',
  'AWS',
  'Git',
]

export default function App() {
  return (
    <>
      <div className="aurora">
        <div className="blob blob-1" />
        <div className="blob blob-2" />
        <div className="blob blob-3" />
      </div>

      <Nav />
      <main>
        <Hero />
        <div className="marquee">
          <div className="marquee-track">
            {[0, 1].map((k) => (
              <div key={k} style={{ display: 'flex', gap: 44 }}>
                {marquee.map((m) => (
                  <span key={m}>{m}</span>
                ))}
              </div>
            ))}
          </div>
        </div>
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
