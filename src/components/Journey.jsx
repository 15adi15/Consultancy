import { memo, useLayoutEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowLeft, ArrowRight, Mouse } from 'lucide-react'
import { milestones } from '../milestones'
import usePageTurn from './usePageTurn'
import { paperFold } from './paperFold'
import './Journey.css'

const last = milestones.length - 1
const pageNumber = value => String(value).padStart(2, '0')

const Illustration = memo(function Illustration({ index }) {
  const entry = milestones[index]
  return (
    <div className="leaf illustrated" aria-hidden="true">
      <div className="folio-head">Sanjay Sharad Bhore</div>
      <img src={entry.art} alt="" loading="lazy" draggable="false" />
      <div className="figure-caption">Fig. {pageNumber(index + 1)} &nbsp; · &nbsp; {entry.caption}</div>
    </div>
  )
})

const Story = memo(function Story({ index }) {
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
})

function Spread({ page: { from, to, progress }, index }) {
  const right = useRef(null)
  const [size, setSize] = useState(null)
  useLayoutEffect(() => {
    const measure = new ResizeObserver(([entry]) => setSize(entry.contentRect))
    measure.observe(right.current)
    return () => measure.disconnect()
  }, [])

  const fold = size && progress > 0 && progress < 1 && paperFold(progress, size.width, size.height)
  return (
    <div className="spread">
      <div className="left-page">
        <Illustration index={fold ? from : index} />
      </div>
      <div className="right-page" ref={right}>
        <div className="page-content" aria-hidden={fold ? index !== to : false}>
          <Illustration index={fold ? to : index} />
          <Story index={fold ? to : index} />
        </div>
        {fold && (
          <>
            <div className="sheet-front page-content" style={fold.front} aria-hidden={index !== from}>
              <Illustration index={from} />
              <Story index={from} />
            </div>
            <div className="sheet-shadow" style={fold.shadow} aria-hidden="true">
              <div className="sheet-back" style={fold.back}>
                <Illustration index={to} />
              </div>
            </div>
          </>
        )}
      </div>
      {!fold && index < last && <span className="page-corner" aria-hidden="true" />}
    </div>
  )
}

export default function Journey() {
  const { track, stage, book, page, index, previous, next, go } = usePageTurn(last)
  return (
    <section className="journal" id="journey" ref={track} aria-labelledby="journey-title"
      style={{ '--turns': last }}
      onKeyDown={e => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
          e.preventDefault()
          go(e.key === 'ArrowRight' ? next : previous)
        }
      }}>
      <div className="journal-stage" ref={stage}>
        <div className="journal-layout">
          <div className="journal-heading">
            <div>
              <div className="eyebrow">Sanjay’s career journal</div>
              <h2 id="journey-title">Twenty years <em>in paper.</em></h2>
            </div>
            <p className="journal-hint"><Mouse size={17} /><span><span className="scroll-prompt">Scroll or drag</span><span className="swipe-prompt">Drag</span> the corner to turn the page</span></p>
            <a className="skip-journal" href="#contact">Skip journal <ArrowDown size={15} /></a>
          </div>
          <div className="binding" ref={book} tabIndex={0} role="group" aria-label="Career journal. Swipe, drag the corner or use the left and right arrow keys to turn pages.">
            <Spread page={page} index={index} />
          </div>
          <div className="journal-controls">
            <button className="round-button" disabled={previous < 0} onClick={() => go(previous)} aria-label="Previous page"><ArrowLeft /></button>
            <div className="year-list">
              {milestones.map(({ year }, i) => (
                <button key={year} onClick={() => go(i)} aria-current={i === index ? 'step' : undefined}>{year}</button>
              ))}
            </div>
            <button className="round-button" disabled={next > last} onClick={() => go(next)} aria-label="Next page"><ArrowRight /></button>
          </div>
          <span className="page-announcement" aria-live="polite">{milestones[index].year}. {milestones[index].title}.</span>
        </div>
      </div>
    </section>
  )
}
