import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import Brand from './Brand'
import './Navbar.css'

const links = [
  ['home', 'Home'],
  ['expertise', 'Expertise'],
  ['calculator', 'Impact calculator'],
  ['about', 'About'],
  ['journey', 'Journey'],
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('home')
  const toggle = useRef(null)

  useEffect(() => {
    const sections = [...links, ['contact']].map(([id]) => document.getElementById(id))
    function update() {
      setScrolled(window.scrollY > 30)
      const current = sections.findLast(section => section.getBoundingClientRect().top <= innerHeight * 0.35)
      const atEnd = Math.ceil(window.scrollY + innerHeight) >= document.documentElement.scrollHeight
      setActive(atEnd ? 'contact' : current?.id ?? 'home')
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return (
    <header className={`site-header${scrolled || open ? ' solid' : ''}`}
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
      }}
      onKeyDown={event => {
        if (open && event.key === 'Escape') {
          setOpen(false)
          toggle.current.focus()
        }
      }}
    >
      <div className="wrap nav-inner" onClick={event => {
        if (event.target.closest('a')) setOpen(false)
      }}>
        <Brand />
        <button ref={toggle} className="nav-toggle" aria-label={open ? 'Close navigation' : 'Open navigation'}
          aria-controls="nav-links" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
        <nav id="nav-links" className={open ? 'expanded' : ''} aria-label="Main">
          {links.map(([id, label]) => (
            <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined}>{label}</a>
          ))}
        </nav>
        <a className="nav-contact" href="#contact" aria-current={active === 'contact' ? 'location' : undefined}>Get in touch <ArrowUpRight size={17} /></a>
      </div>
    </header>
  )
}
