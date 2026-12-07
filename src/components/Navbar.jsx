import { useEffect, useState } from 'react'
import { Menu, X, Sun, Moon, Download } from 'lucide-react'
import { SITE } from '../data/content'
const links = [['Home', 'home'], ['About', 'about'], ['What I Build', 'build'], ['Focus Areas', 'focus'], ['Projects', 'projects'], ['Skills', 'skills'], ['My Approach', 'approach'], ['Contact', 'contact']]
export default function Navbar({ theme, toggle }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 12)
    f(); window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])
  return (
    <header className={'nav' + (scrolled ? ' scrolled' : '')}>
      <div className="container nav-in">
        <a href="#home" className="logo" aria-label="Mary Wamathai, home"><span>MW</span>Mary Wamathai</a>
        <nav className={'links' + (open ? ' open' : '')} aria-label="Main">
          {links.map(([l, id]) => <a key={id} href={'#' + id} onClick={() => setOpen(false)}>{l}</a>)}
          <a className="btn btn-sm mobile-cv" href={SITE.cv} download><Download size={16} /> Download CV</a>
        </nav>
        <div className="nav-actions">
          <button className="icon-btn" onClick={toggle} aria-label="Toggle dark mode">{theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}</button>
          <a className="btn btn-sm desk-cv" href={SITE.cv} download><Download size={16} /> Download CV</a>
          <button className="icon-btn burger" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>{open ? <X size={20} /> : <Menu size={20} />}</button>
        </div>
      </div>
    </header>
  )
}
