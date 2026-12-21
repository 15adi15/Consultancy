import { useRef } from 'react'
import { useInView } from 'framer-motion'
import './ResourceScene.css'

const grove = [
  [10, 127, .91], [45, 133, 1.32], [79, 130, .65], [110, 142, .96], [163, 142, .72],
  [222, 158, .62], [259, 153, .92], [304, 150, .67], [340, 142, 1.18], [384, 146, .89],
  [433, 139, .84], [471, 121, 1.18], [498, 129, .72], [549, 108, 1.05], [590, 109, .82],
]

function Forest({ growth, edgesOnly }) {
  return (
    <g className="grove">
      {grove.map(([x, y, size], i) => {
        if (edgesOnly && x > 95 && x < 480) return null
        const scale = edgesOnly ? .85 : .5 + .5 * Math.min(growth * (1.7 + i % 3), 1)
        return (
          <g key={x} transform={'translate(' + x + ' ' + y + ') scale(' + size + ')'}>
            <g className="folded-pine" style={{ '--order': i, '--size': scale, color: ['#81a05c','#60804b','#a2b86a'][i % 3] }}>
              <path fill="#926e46" d="M-3 -30h6V0h-6z" />
              <path fill="currentColor" d="M0 -93 17 -58H10L23 -35H14L29 -10H-29L-14 -35H-23L-10 -58H-17Z" />
              <path fill="#1c3b22" opacity=".4" d="M0 -93 17 -58H10L23 -35H14L29 -10H0Z" />
              <path fill="#324723" opacity=".35" d="M-14 -35H14L18 -29ZM-10 -58H10L13 -52Z" />
            </g>
          </g>
        )
      })}
    </g>
  )
}

function River({ progress }) {
  return (
    <g className="river" style={{ '--rise': -progress * 38 + 'px', '--sail': 180 + progress * 240 + 'px' }}>
      <path className="wave" fill="#94c7b8" d="M0 113Q75 94 150 113T300 113T450 113T600 113T750 113T900 113V230H0Z" />
      <g className="sailing">
        <g className="boat">
          <path fill="#fffdf2" d="M-55 89 -24 93 0 52 23 93 56 89 32 117H-32Z" />
          <path fill="#c5a678" d="M0 52V99L24 94Z" />
          <path fill="#eccea0" d="M-55 89 1 97 32 117H-32Z" />
          <path fill="#fff6d9" d="M-32 117 0 97 56 89 32 117Z" />
          <path fill="#d5af76" d="M-32 117 0 97 -24 114Z" />
        </g>
      </g>
      <path className="wave" fill="#629e90" d="M0 124Q75 146 150 124T300 124T450 124T600 124T750 124T900 124V230H0Z" />
      <path className="wave" fill="#477d72" d="M0 148Q75 132 150 148T300 148T450 148T600 148T750 148T900 148V230H0Z" />
    </g>
  )
}

function Mill({ progress }) {
  return (
    <g transform="translate(205 10)">
      <g className="vapour" style={{ '--steam': 1 - progress * .8 }}>
        {[0,1,2,3,4].map(i => <circle key={i} fill="#fffdf2" cx={135 + i * 13} cy={38 - i * 6} r={6 + 2 * i} />)}
      </g>
      <path fill="#94663f" d="M123 96 126 40H144L147 96Z" />
      <path fill="#c3935e" d="M123 96 126 40H136V96Z" />
      <path fill="#b78b5a" d="M0 89 42 63V89L84 63V89L126 63V89H180V146H0Z" />
      <path fill="#fff5da" d="M0 92 42 70V92L84 70V92L126 70V146H0Z" />
      <path fill="#e5c999" d="M126 89H176V134H126Z" />
      {Array.from({ length: 8 }, (_, i) => <rect key={i} x={10 + i * 21} y="101" width="11" height="15" fill="#755734" />)}
    </g>
  )
}

export default function ResourceScene({ resource, progress }) {
  const view = useRef(null)
  const visible = useInView(view, { amount: .18 })
  return (
    <svg ref={view} className={'resource-scene' + (visible ? ' in-view' : '')} viewBox="0 0 600 175" aria-hidden="true">
      <circle fill="#ecca92" cx="453" cy="80" r="50" />
      <path fill="#c6ce91" d="M0 76Q116 28 263 96Q332 125 476 63Q532 41 600 49V175H0Z" />
      <path fill="#aaba7b" d="M0 114Q53 148 209 95Q342 53 454 103T600 80V175H0Z" />
      <path fill="#859d5e" d="M0 79C186 174 452 80 600 71V175H0Z" />
      {resource === 'steam' && <Mill progress={progress} />}
      <Forest growth={progress} edgesOnly={resource !== 'fibre'} />
      <path fill="#688052" d="M0 112Q157 149 261 138Q483 117 600 83V175H0Z" />
      <path fill="#4b673e" d="M0 123C199 130 296 225 600 116V175H0Z" />
      {resource === 'water' && <River progress={progress} />}
    </svg>
  )
}
