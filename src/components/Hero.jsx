import { ArrowDown, ArrowUpRight, Plus } from 'lucide-react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import valley from '../assets/paper-valley.webp'
import avatar from '../assets/consultant-avatar.webp'
import './Hero.css'

const points = [
  { x: 57, y: 54, title: 'Fibre yield', resource: 'fibre' },
  { x: 41.8, y: 89.8, title: 'Water reuse', resource: 'water' },
  { x: 74, y: 63, title: 'Paper production' },
]

function Landscape({ onResource, onExplore }) {
  const stage = useRef(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: stage, offset: ['start start', 'end start'] })
  const flight = useTransform(scrollYProgress, [0, 1], ['0vw', '23vw'])
  const lift = useTransform(scrollYProgress, [0, 1], ['0%', '-160%'])
  const fall = useTransform(scrollYProgress, [0, 1], ['0vh', '30vh'])
  const turn = useTransform(scrollYProgress, [0, 1], [0, 175])
  const downstream = useTransform(scrollYProgress, [0, .35, .7, 1], ['0%', '-130%', '-210%', '-295%'])
  const bend = useTransform(scrollYProgress, [0, .35, .7, 1], ['0%', '-8%', '18%', '80%'])

  return (
    <div ref={stage} className="landscape" role="group" aria-label="Explore the paper mill landscape">
      <img src={valley} className="valley" alt="A paper mill among folded green trees, with a sheet of paper unfurling beside a river" fetchPriority="high" />
      <motion.svg className="birds" viewBox="0 0 150 68" aria-hidden="true"
        style={reduced ? {} : { x: flight, y: lift }}>
        <path d="M4 37q15 -2 22 5q3 -9 18 -12q-12 7 -17 18q-9 -8 -23 -11Z" />
        <path d="M57 7q11 -2 20 7q8 -7 19 -6q-11 2 -19 10q-8 -8 -20 -11Z" />
        <path d="M99 47q15 -3 23 6q6 -6 20 -5q-12 2 -21 10q-8 -9 -22 -11Z" />
      </motion.svg>
      <motion.div className="falling-leaves" aria-hidden="true" style={reduced ? {} : { y: fall, rotate: turn }}>
        <i /><i />
      </motion.div>
      <motion.svg className="river-boat" viewBox="0 0 100 66" aria-hidden="true"
        style={reduced ? {} : { x: downstream, y: bend }}>
        <ellipse cx="48" cy="57" rx="42" ry="6" fill="none" stroke="#fffcec" opacity=".7" />
        <path d="M8 35 35 40 49 7 70 36 95 28 73 53 27 59Z" fill="#fffcf0" />
        <path d="M49 7 70 36 50 42Z" fill="#b5986d" />
        <path d="M27 59 50 42 95 28 73 53Z" fill="#e7cd9f" />
        <path d="M8 35 50 42 27 59Z" fill="#f6e7c7" />
        <path d="M27 59 50 42 41 54Z" fill="#a48250" />
      </motion.svg>
      {points.map(({ x, y, title, resource }) => (
        <a key={title} className="hotspot" aria-label={title}
          style={{ left: x + '%', top: y + '%' }}
          href={resource ? '#resources' : '#expertise'}
          onClick={() => resource ? onResource(resource) : onExplore(0)}>
          <Plus aria-hidden="true" size={17} />
          <span>{title} <ArrowUpRight size={15} /></span>
        </a>
      ))}
    </div>
  )
}

export default function Hero({ onExplore, onResource }) {
  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <div className="wrap hero-layout">
        <div className="hero-content">
          <div className="eyebrow">Pulp &amp; paper consulting</div>
          <h1 id="hero-title">Engineering better <em>paper mills.</em></h1>
          <p>Helping pulp and paper mills improve fibre yield, recover chemicals and use less water and energy.</p>
          <div className="hero-actions">
            <a className="button" href="#expertise" onClick={() => onExplore(0)}>
              Explore expertise <ArrowDown size={19} />
            </a>
            <a className="meet-link" href="#about">
              <img src={avatar} alt="" width="42" height="42" />
              Meet Sanjay <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
      </div>
      <Landscape onExplore={onExplore} onResource={onResource} />
    </section>
  )
}
