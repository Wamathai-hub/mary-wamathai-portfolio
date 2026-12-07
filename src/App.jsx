import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import { About, WhatIBuild, FocusAreas, Skills, MyApproach, Journey } from './components/Sections'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'
import './styles/global.css'

export default function App() {
  const [theme, setTheme] = useState(() => { try { return localStorage.getItem('theme') || 'light' } catch { return 'light' } })
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try { localStorage.setItem('theme', theme) } catch { /* storage unavailable */ }
  }, [theme])
  return (<>
    <Navbar theme={theme} toggle={() => setTheme(t => (t === 'dark' ? 'light' : 'dark'))} />
    <main><Hero /><About /><WhatIBuild /><FocusAreas /><Projects /><Skills /><MyApproach /><Journey /><Contact /></main>
    <Footer />
  </>)
}
