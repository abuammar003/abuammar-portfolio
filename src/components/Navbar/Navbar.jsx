import { useEffect, useState } from 'react'
import { navLinks } from '../../data/site'
import './Navbar.css'

export default function Navbar() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  return (
    <>
      <header className="nav" id="nav">
        <div className="wrap">
          <a className="brand" href="#home"><i>AA</i>Abu Ammar</a>
          <nav className="links" aria-label="Main">
            {navLinks.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
          </nav>
          <a className="btn solid sm" href="#contact" data-magnet>Hire me</a>
          <button className="burger" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen((o) => !o)}>
            <span></span>
          </button>
        </div>
      </header>
      <div className={`menu${open ? ' open' : ''}`} id="menu">
        {navLinks.map((l) => <a key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</a>)}
        <a href="#contact" onClick={() => setOpen(false)}>Hire me</a>
      </div>
    </>
  )
}
