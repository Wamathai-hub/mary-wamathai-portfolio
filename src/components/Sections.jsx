import { Globe, Layers, LineChart, Megaphone, Code, Database, BarChart3, Bot, Cpu, TrendingUp, Server, Wrench, Sparkles } from 'lucide-react'
import Head from './Head'
import aboutImg from '../assets/images/mary-about.jpg'
import { ABOUT, BUILD, FOCUS, APPROACH, JOURNEY } from '../data/content'
import { SKILLS } from '../data/skills'
const ICONS = { Globe, Layers, LineChart, Megaphone, Code, Database, BarChart3, Bot, Cpu, TrendingUp, Server, Wrench, Sparkles }
const Icon = ({ n }) => { const C = ICONS[n] || Sparkles; return <span className="ico"><C size={22} /></span> }

export const About = () => (
  <section id="about"><div className="container about">
    <img className="about-img" src={aboutImg} alt="Mary Wamathai smiling at a table" loading="lazy" width="800" height="1000" />
    <div>
      <h2>About me</h2>
      {ABOUT.map(p => <p key={p}>{p}</p>)}
      <div className="facts">
        <div className="fact"><h3>Education</h3><p>Bachelor of Science in Information Technology, KCA University</p></div>
        <div className="fact"><h3>Professional interests</h3><p>Software engineering, web development, data science and artificial intelligence</p></div>
        <div className="fact"><h3>Learning journey</h3><p>Academic learning, personal projects and independent exploration</p></div>
        <div className="fact"><h3>Career ambition</h3><p>To build innovative technology solutions and establish my own technology and data-driven business</p></div>
      </div>
    </div>
  </div></section>
)

export const WhatIBuild = () => (
  <section id="build" className="alt"><div className="container">
    <Head title="What I build" />
    <div className="grid">{BUILD.map(b => (
      <article className="card" key={b.title}><Icon n={b.icon} /><h3>{b.title}</h3><p>{b.text}</p><ul>{b.items.map(i => <li key={i}>{i}</li>)}</ul></article>
    ))}</div>
  </div></section>
)

export const FocusAreas = () => (
  <section id="focus"><div className="container">
    <Head title="My areas of focus" sub="Data science and artificial intelligence are the areas I am particularly interested in developing further." />
    <div className="grid">{FOCUS.map(f => (
      <article className="card" key={f.title}><Icon n={f.icon} /><h3>{f.title}</h3><p>{f.text}</p>{f.grow && <span className="tag grow">Growing focus</span>}</article>
    ))}</div>
  </div></section>
)

export const Skills = () => (
  <section id="skills" className="alt"><div className="container">
    <Head title="Skills and technologies" />
    <div className="sgrid">{SKILLS.map(s => (
      <article className="card" key={s.group}>
        <div className="shead"><Icon n={s.icon} /><h3>{s.group}</h3></div>
        <div className="tags">{s.items.map(i => <span className="tag" key={i}>{i}</span>)}</div>
      </article>
    ))}</div>
  </div></section>
)

export const MyApproach = () => (
  <section id="approach" className="approach"><div className="container">
    <Head title="How I approach technology" />
    <ol className="steps">{APPROACH.map(([n, t, d]) => <li key={n}><span className="num">{n}</span><h3>{t}</h3><p>{d}</p></li>)}</ol>
  </div></section>
)

export const Journey = () => (
  <section id="journey"><div className="container">
    <Head title="My professional journey" sub="I am building my professional experience through practical projects and continuous learning." />
    <div className="tl">{JOURNEY.map(([t, d]) => <div key={t}><h3>{t}</h3><p>{d}</p></div>)}</div>
  </div></section>
)
