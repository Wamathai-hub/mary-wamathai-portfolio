import { useState } from 'react'
import { Mail, Github, Linkedin, MapPin, Send } from 'lucide-react'
import { SITE } from '../data/content'
import profile from '../assets/images/mary-profile.jpg'
// Public form endpoint (e.g. Formspree). Set VITE_FORM_ENDPOINT in .env / Vercel. It is not a secret.
const ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT

export default function Contact() {
  const [st, setSt] = useState({ s: 'idle', msg: '' })
  async function submit(e) {
    e.preventDefault()
    const form = e.currentTarget
    const d = Object.fromEntries(new FormData(form))
    if (!ENDPOINT) { // Fallback until an endpoint is set: open the visitor's email app, prefilled
      window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(d.subject)}&body=${encodeURIComponent(d.message + '\n\n' + d.name + ' (' + d.email + ')')}`
      return
    }
    setSt({ s: 'sending', msg: 'Sending...' })
    try {
      const r = await fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(d) })
      if (!r.ok) throw new Error('failed')
      form.reset(); setSt({ s: 'ok', msg: 'Thank you. Your message has been sent.' })
    } catch { setSt({ s: 'err', msg: 'The message could not be sent. Please email ' + SITE.email + ' directly.' }) }
  }
  return (
    <section id="contact" className="alt"><div className="container cgrid">
      <div>
        <img className="avatar" src={profile} alt="Mary Wamathai" loading="lazy" width="104" height="104" />
        <h2>Have a project or an idea? Let's connect.</h2>
        <p>I'm always interested in connecting with people, exploring opportunities, collaborating on ideas and building meaningful digital solutions.</p>
        <ul className="info">
          <li><Mail size={18} /> {SITE.email}</li>
          <li><MapPin size={18} /> {SITE.location}</li>
        </ul>
        <div className="cta">
          <a className="btn" href={'mailto:' + SITE.email}><Mail size={16} /> Email Me</a>
          <a className="btn ghost" href={SITE.github} target="_blank" rel="noreferrer"><Github size={16} /> GitHub</a>
          <a className="btn ghost" href={SITE.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16} /> LinkedIn</a>
        </div>
      </div>
      <form className="form" onSubmit={submit}>
        <label>Full Name<input name="name" required autoComplete="name" /></label>
        <label>Email Address<input name="email" type="email" required autoComplete="email" /></label>
        <label>Subject<input name="subject" required /></label>
        <label>Message<textarea name="message" rows="5" required /></label>
        <button className="btn" type="submit" disabled={st.s === 'sending'}><Send size={16} /> Send message</button>
        <p className={'msg ' + st.s} role="status" aria-live="polite">{st.msg}</p>
      </form>
    </div></section>
  )
}
