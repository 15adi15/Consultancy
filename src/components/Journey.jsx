import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowLeft, ArrowRight } from 'lucide-react'
import { milestones } from '../milestones'
import './Journey.css'

const last = milestones.length - 1
const pageNumber = value => String(value).padStart(2, '0')

function Illustration({ index }) {
  const entry = milestones[index]
  return (
    <div className="leaf illustrated" aria-hidden="true">
      <div className="folio-head">Sanjay Sharad Bhore</div>
      <img src={entry.art} alt="" loading="lazy" draggable="false" />
      <div className="figure-caption">Fig. {pageNumber(index + 1)} &nbsp; · &nbsp; {entry.caption}</div>
    </div>
  )
}

function Story({ index }) {
  const entry = milestones[index]
  return (
    <div className="leaf written">
      <div className="folio-head">{entry.sample ? 'Sample milestone · Fictional' : 'Career milestone'}</div>
      <div className="entry-copy">
        <div className="entry-year">{entry.year}</div>
        <h3>{entry.title}</h3>
        <p>{entry.story}</p>
      </div>
      <span className="folio-number">{pageNumber(index + 1)} / {pageNumber(milestones.length)}</span>
    </div>
  )
}

export default function Journey() {
  const track = useRef(null)
  const stage = useRef(null)
  const book = useRef(null)
  const start = useRef(null)
  const wheel = useRef({ time: 0, distance: 0, turned: false })
  const [page, setPage] = useState({ index: 0, from: null })
  const { index, from } = page
  const forward = from < index

  // The extra distance exists only when the entire spread fits beneath the header.
  // Use native scrolling so the journal can be passed in either direction.
  useEffect(() => {
    const el = track.current
    const sheet = stage.current
    function readPage() {
      const distance = el.offsetHeight - sheet.offsetHeight
      if (distance <= 0) return
      const progress = (sheet.getBoundingClientRect().top - el.getBoundingClientRect().top) / distance
      const next = Math.round(Math.max(0, Math.min(progress, 1)) * last)
      setPage(prev => prev.index === next ? prev : { from: prev.index, index: next })
    }
    readPage()
    window.addEventListener('scroll', readPage, { passive: true })
    window.addEventListener('resize', readPage)
    return () => {
      window.removeEventListener('scroll', readPage)
      window.removeEventListener('resize', readPage)
    }
  }, [])

  const go = useCallback(next => {
    if (next < 0 || next > last || next === index) return
    const el = track.current
    const distance = el.offsetHeight - stage.current.offsetHeight
    if (distance > 0) {
      const inset = parseFloat(getComputedStyle(stage.current).top)
      window.scrollBy({ top: el.getBoundingClientRect().top - inset + distance * next / last, behavior: 'instant' })
    }
    setPage({ from: index, index: next })
  }, [index])

  useEffect(() => {
    const spread = book.current
    function turn(event) {
      if (event.ctrlKey || Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return
      event.preventDefault()
      // One horizontal trackpad gesture includes a tail of inertial events.
      const gesture = wheel.current
      if (event.timeStamp - gesture.time > 180 || event.deltaX * gesture.distance < 0) {
        gesture.turned = false
        gesture.distance = 0
      }
      gesture.time = event.timeStamp
      gesture.distance += event.deltaX * (event.deltaMode === 1 ? 16 : 1)
      if (gesture.turned || Math.abs(gesture.distance) < 34) return
      gesture.turned = true
      go(index + Math.sign(gesture.distance))
    }
    spread.addEventListener('wheel', turn, { passive: false })
    return () => spread.removeEventListener('wheel', turn)
  }, [go, index])

  function finishDrag(event) {
    if (!start.current) return
    const dx = event.clientX - start.current.x
    const dy = event.clientY - start.current.y
    if (Math.abs(dx) > Math.max(38, Math.abs(dy) * 1.3)) go(index + (dx < 0 ? 1 : -1))
    start.current = null
  }

  return (
    <section className="journal" id="journey" ref={track} aria-labelledby="journey-title"
      style={{ '--turns': last }}
      onKeyDown={e => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
          e.preventDefault()
          go(index + (e.key === 'ArrowRight' ? 1 : -1))
        }
      }}>
      <div className="journal-stage" ref={stage}>
        <div className="wrap journal-layout">
          <div className="journal-heading">
            <div>
              <div className="eyebrow">Sanjay’s career journal</div>
              <h2 id="journey-title">Twenty years <em>in paper.</em></h2>
            </div>
            <a className="skip-journal" href="#contact">Skip journal <ArrowDown size={15} /></a>
          </div>
          <div className="binding" ref={book} tabIndex={0} role="group" aria-label="Career journal. Swipe or use the left and right arrow keys to turn pages."
            onPointerDown={e => {
              if (!e.isPrimary || e.button !== 0) return
              start.current = { x: e.clientX, y: e.clientY }
              e.currentTarget.setPointerCapture(e.pointerId)
            }}
            onPointerUp={finishDrag} onPointerCancel={() => { start.current = null }}>
            <div className="spread" data-direction={forward ? 'forward' : 'back'} key={index}>
              <Illustration index={index} />
              <Story index={index} />
              {from !== null && (
                <>
                  <div className="under-page" aria-hidden="true">
                    {forward ? <Illustration index={from} /> : <Story index={from} />}
                  </div>
                  <div className="turning-sheet" aria-hidden="true"
                    onAnimationEnd={() => setPage(current => current.index === index ? { index, from: null } : current)}>
                    <Story index={forward ? from : index} />
                    <Illustration index={forward ? index : from} />
                  </div>
                </>
              )}
            </div>
          </div>
          <div className="journal-controls">
            <button className="round-button" disabled={index === 0} onClick={() => go(index - 1)} aria-label="Previous page"><ArrowLeft /></button>
            <div className="year-list">
              {milestones.map(({ year }, i) => (
                <button key={year} onClick={() => go(i)} aria-current={i === index ? 'step' : undefined}>{year}</button>
              ))}
            </div>
            <button className="round-button" disabled={index === last} onClick={() => go(index + 1)} aria-label="Next page"><ArrowRight /></button>
          </div>
          <p className="journal-hint" aria-live="polite">
            <span className="page-announcement">{milestones[index].year}. {milestones[index].title}. </span>
            {milestones[index].sample && 'Sample timeline. Events are fictional.'}{' '}
            <span><span className="scroll-prompt">Scroll, swipe</span><span className="swipe-prompt">Swipe</span> or use the arrows to turn the page.</span>
          </p>
        </div>
      </div>
    </section>
  )
}
