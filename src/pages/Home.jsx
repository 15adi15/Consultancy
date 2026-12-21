import { useState } from 'react'
import { ArrowUp, ArrowUpRight, BookOpen, Plus } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import Brand from '../components/Brand'
import Hero from '../components/Hero'
import Calculator from '../components/Calculator'
import Journey from '../components/Journey'
import { consultant, specialisms } from '../content'
import portrait from '../assets/consultant.webp'
import './Home.css'

function Reveal({ children, className }) {
  const reduced = useReducedMotion()
  return (
    <motion.div className={className} initial={reduced ? false : { y: 32 }}
      whileInView={{ y: 0 }} viewport={{ once: true, margin: '0px 0px -5% 0px' }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  )
}

function GrowthRings() {
  const reduced = useReducedMotion()
  return (
    <motion.svg className="growth-rings" viewBox="-260 -250 520 500" fill="none" aria-hidden="true"
      initial={reduced ? false : "hidden"} whileInView="shown" viewport={{ once: true, amount: .18 }}>
      {Array.from({ length: 20 }, (_, year) => (
        <motion.g key={year} variants={{ hidden: { opacity: 0 }, shown: { opacity: 1 } }}
          transition={{ duration: .7, delay: .06 * year }}>
          <g transform={`rotate(${year * 1.3}) scale(${(year + 1) / 20})`}>
            <path vectorEffect="non-scaling-stroke"
              d="M5 -232C65 -229 74 -203 130 -191S202 -125 210 -88S239 -51 234 14S199 107 175 146S114 188 72 216S-18 217 -56 214S-113 181 -155 164S-192 105 -214 70S-212 -15 -214 -59S-183 -112 -158 -155S-101 -184 -68 -208S-22 -234 5 -232Z" />
            <path strokeDasharray="2 3" vectorEffect="non-scaling-stroke"
              d="M-196 83Q-138 201 -29 204M103 -195Q179 -185 198 -97M216 -32Q239 34 184 109" />
          </g>
        </motion.g>
      ))}
    </motion.svg>
  )
}

export default function Home({ onEnquire }) {
  const [selected, setSelected] = useState(0)
  const [resource, setResource] = useState('water')
  const featured = specialisms[selected ?? 0]
  return (
    <>
      <main>
        <Hero onExplore={setSelected} onResource={setResource} />
        <section className="section wrap expertise" id="expertise" aria-labelledby="expertise-title">
          <Reveal className="expertise-grid">
            <div className="section-head">
              <div className="eyebrow">Our expertise</div>
              <h2 id="expertise-title">Inside <em>the mill.</em></h2>
            </div>
            <div className="machine-photo">
              <img key={featured.title} src={featured.photo}
                alt={featured.alt} loading="lazy" />
            </div>
            <div className="services">
              {specialisms.map(({ title, description }, i) => (
                <div key={title} className="service">
                  <h3>
                    <button aria-expanded={selected === i} aria-controls={`detail-${i}`}
                      onClick={() => setSelected(i === selected ? null : i)}>
                      <span>0{i + 1}</span>{title}<Plus size={22} />
                    </button>
                  </h3>
                  <div className="service-detail" id={`detail-${i}`} inert={i !== selected} aria-hidden={i !== selected}>
                    <div>
                      <p>{description}</p>
                      <button className="text-link" onClick={() => onEnquire({ topic: title })}>
                        Discuss this area <ArrowUpRight size={17} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </section>
        <Calculator onEnquire={onEnquire} resource={resource} onResource={setResource} />
        <section id="about" className="section wrap about" aria-labelledby="about-title">
          <Reveal className="profile">
            <img fetchPriority="low" src={portrait} alt={consultant.name} width="960" height="1152" />
            <div>
              <div className="eyebrow">Meet your consultant</div>
              <h2 id="about-title">Sanjay Sharad <em>Bhore</em></h2>
              <p className="role">Chemical engineer · Pulp &amp; paper consultant</p>
              <p>Why is the same grade of paper using more steam this month? Where is fibre leaving the process? These are the kinds of questions Sanjay helps mill teams investigate.</p>
              <p>A review starts with what operators have noticed on shift. Sanjay compares those observations with production records and lab results to propose a mill trial and a way to measure its effect.</p>
              <div className="profile-links">
                <button className="text-link" onClick={() => onEnquire({})}>
                  Talk to Sanjay <ArrowUpRight size={18} />
                </button>
                <a className="text-link" href="#journey">Open career journal <BookOpen size={18} /></a>
              </div>
            </div>
          </Reveal>
        </section>
        <Journey />
        <section className="contact" id="contact" aria-labelledby="contact-title">
          <GrowthRings />
          <div className="wrap section">
            <div className="eyebrow">Get in touch</div>
            <h2 id="contact-title">Let’s talk about <em>your mill.</em></h2>
            <div className="contact-links">
              <button className="button" onClick={() => onEnquire({})}>
                Start an enquiry <ArrowUpRight size={19} />
              </button>
              <a href={`mailto:${consultant.email}`}>{consultant.email}</a>
            </div>
          </div>
        </section>
      </main>
      <footer>
        <div className="wrap footer-inner">
          <Brand />
          <small>© {new Date().getFullYear()} Global Industrial Consulting</small>
          <a href="#home">Back to top <ArrowUp size={17} /></a>
        </div>
      </footer>
    </>
  )
}
