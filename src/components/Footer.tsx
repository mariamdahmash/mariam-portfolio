import { profile } from '../data'

export default function Footer() {
  return (
    <footer>
      <div className="container">
        <div className="footer-inner">
          <span>
            © {new Date().getFullYear()} {profile.name}. Built with React, TypeScript and Vite.
          </span>
          <div className="footer-links">
            <a href={profile.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a href={`mailto:${profile.email}`}>Email</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
