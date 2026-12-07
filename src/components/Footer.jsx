import { SITE } from '../data/content'
export default function Footer() {
  return (
    <footer><div className="container">
      <div className="fgrid">
        <div><h3>{SITE.name}</h3><p>{SITE.title}</p><p>{SITE.location}</p></div>
        <nav aria-label="Footer">
          <a href="#home">Home</a><a href="#about">About</a><a href="#projects">Projects</a><a href="#contact">Contact</a>
          <a href={SITE.github} target="_blank" rel="noreferrer">GitHub</a>
          <a href={SITE.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a href={'mailto:' + SITE.email}>Email</a>
        </nav>
      </div>
      <p className="copy">© {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
    </div></footer>
  )
}
