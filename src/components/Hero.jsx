import { Github, Linkedin, Mail, MapPin, Download } from 'lucide-react'
import heroImg from '../assets/images/mary-hero.jpg'
import { SITE } from '../data/content'
export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container hero-grid">
        <div className="hero-text">
          <h1 style={{ '--i': 0 }}>Building Digital Solutions Through Technology, Creativity and Innovation.</h1>
          <div className="intro" style={{ '--i': 1 }}>
            <p><strong>Hello, I'm Mary Wamathai.</strong></p>
            <p>A Software Engineer and Digital Marketing Professional passionate about building practical digital solutions, developing modern web applications and exploring the possibilities of data science and artificial intelligence.</p>
            <p>I enjoy transforming ideas into functional solutions through technology, creativity and problem-solving.</p>
          </div>
          <p className="meta" style={{ '--i': 2 }}><strong>{SITE.name}</strong>{SITE.title}<span><MapPin size={16} /> {SITE.location}</span></p>
          <div className="cta" style={{ '--i': 3 }}>
            <a className="btn" href="#projects">View My Projects</a>
            <a className="btn ghost" href="#about">About Me</a>
            <a className="btn ghost" href={SITE.cv} download><Download size={16} /> Download CV</a>
          </div>
          <div className="social" style={{ '--i': 4 }}>
            <a className="icon-btn" href={SITE.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18} /></a>
            <a className="icon-btn" href={SITE.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18} /></a>
            <a className="icon-btn" href={'mailto:' + SITE.email} aria-label="Email"><Mail size={18} /></a>
          </div>
        </div>
        <figure className="portrait"><img src={heroImg} alt="Portrait of Mary Wamathai" width="800" height="1000" /></figure>
      </div>
    </section>
  )
}
