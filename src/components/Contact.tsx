import { ArrowUpRight, Download, Github, Linkedin, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { profile } from '../data'
import Reveal from './Reveal'

export default function Contact() {
  return (
    <section id="contact">
      <div className="container">
        <Reveal>
          <div className="section-label">Contact</div>
        </Reveal>
        <Reveal delay={0.06}>
          <div className="contact-card">
            <h2 className="contact-title">
              Let&apos;s build something <span className="grad-text">worth shipping</span>.
            </h2>
            <p className="contact-sub">
              I&apos;m open to full-stack roles and freelance projects. The fastest way to reach me is email.
            </p>
            <div className="contact-actions">
              <a className="btn btn-primary" href={`mailto:${profile.email}`}>
                <Mail size={16} /> Email me
              </a>
              <a className="btn" href={profile.cv} download>
                <Download size={16} /> Download CV
              </a>
              <a className="btn" href={profile.whatsapp} target="_blank" rel="noreferrer">
                <MessageCircle size={16} /> WhatsApp
              </a>
              <a className="btn" href={profile.github} target="_blank" rel="noreferrer">
                <Github size={16} /> GitHub
              </a>
              <a className="btn" href={profile.linkedin} target="_blank" rel="noreferrer">
                <Linkedin size={16} /> LinkedIn <ArrowUpRight size={14} />
              </a>
            </div>
            <div className="contact-meta">
              <a href={`mailto:${profile.email}`}>
                <Mail size={14} /> {profile.email}
              </a>
              <a href={`tel:${profile.phoneHref}`}>
                <Phone size={14} /> {profile.phone}
              </a>
              <a href={profile.whatsapp} target="_blank" rel="noreferrer">
                <MessageCircle size={14} /> WhatsApp
              </a>
              <span>
                <MapPin size={14} /> {profile.location}
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
