import { useEffect, useState } from 'react'
import { Github, ExternalLink, X } from 'lucide-react'
import Head from './Head'
import { PROJECTS } from '../data/projects'
const slug = s => s.toLowerCase().replace(/\s+/g, '-')
const Links = ({ p }) => (<>
  {p.live && <a className="btn btn-sm" href={p.live} target="_blank" rel="noreferrer"><ExternalLink size={15} /> View Project</a>}
  {p.github && <a className="btn btn-sm ghost" href={p.github} target="_blank" rel="noreferrer"><Github size={15} /> GitHub</a>}
</>)
const Tags = ({ items }) => <div className="tags">{items.map(t => <span className="tag" key={t}>{t}</span>)}</div>

export default function Projects() {
  const [sel, setSel] = useState(null)
  useEffect(() => {
    if (!sel) return
    const k = e => e.key === 'Escape' && setSel(null)
    window.addEventListener('keydown', k); document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', k); document.body.style.overflow = '' }
  }, [sel])
  return (
    <section id="projects" className="alt"><div className="container">
      <Head title="Featured projects" sub="Select a project to see its features and technologies." />
      <div className="pgrid">{PROJECTS.map(p => (
        <article className="pcard" key={p.id}>
          <div className="pthumb">{p.image ? <img src={p.image} alt={p.title + ' preview'} loading="lazy" /> : <span>{p.category}</span>}</div>
          <div className="pbody">
            <span className={'status s-' + slug(p.status)}>{p.status}</span>
            <h3>{p.title}</h3><p>{p.description}</p><Tags items={p.tech} />
            <div className="pactions"><button className="btn btn-sm" onClick={() => setSel(p)}>View details</button><Links p={p} /></div>
          </div>
        </article>
      ))}</div>
      {sel && (
        <div className="modal" onClick={() => setSel(null)}>
          <div className="mbox" role="dialog" aria-modal="true" aria-label={sel.title} onClick={e => e.stopPropagation()}>
            <button className="icon-btn close" onClick={() => setSel(null)} aria-label="Close" autoFocus><X size={18} /></button>
            {sel.image && <img className="mimg" src={sel.image} alt={sel.title + ' screenshot'} />}
            <span className={'status s-' + slug(sel.status)}>{sel.status}</span>
            <h3>{sel.title}</h3><p className="cat">{sel.category}</p><p>{sel.description}</p>
            <h4>Features</h4><ul>{sel.features.map(f => <li key={f}>{f}</li>)}</ul>
            <h4>Technologies</h4><Tags items={sel.tech} />
            <div className="pactions"><Links p={sel} /></div>
            {!sel.live && !sel.github && <p className="note">Project links will appear here once they are added.</p>}
          </div>
        </div>
      )}
    </div></section>
  )
}
