import { useEffect, useRef, useState } from 'react'

const clamp = x => Math.min(1, Math.max(0, x))
const resting = index => ({ from: index, to: index, progress: 0 })
const visible = page => page.progress < .5 ? page.from : page.to
const adjacent = (page, direction) => {
  if (page.from === page.to) return page.from + direction
  return direction < 0 ? page.from : page.to
}

// Leave a flat interval between successive turns so each spread can be read.
function scrollPosition(slot) {
  const whole = Math.floor(slot)
  return whole + clamp((slot - whole - .055) / .77)
}

function spreadAt(position) {
  const from = Math.floor(position)
  return Number.isInteger(position) ? resting(from) : { from, to: from + 1, progress: position - from }
}

export default function usePageTurn(last) {
  const track = useRef(null)
  const stage = useRef(null)
  const book = useRef(null)
  const navigate = useRef(null)
  const [page, setPage] = useState(() => resting(0))

  useEffect(() => {
    const section = track.current
    const panel = stage.current
    const binding = book.current
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    let current = resting(0)
    let goal = 0
    let frame = 0
    let previousTime = 0
    let manual = false
    let drag = null

    function show(next) {
      current = next
      setPage(next)
    }

    function stop() {
      cancelAnimationFrame(frame)
      frame = 0
      manual = false
    }

    // Small wheel movements follow the finger. Limit the speed of a large
    // trackpad impulse while leaving native vertical scroll and anchors intact.
    function follow(now) {
      const elapsed = Math.min(50, Math.max(0, now - previousTime))
      previousTime = now
      const position = current.from + current.progress * (current.to - current.from)
      const delta = goal - position
      const step = elapsed / 1220 * Math.max(1, Math.abs(delta) * 1.6)
      if (Math.abs(delta) <= step) {
        show(spreadAt(goal))
        frame = 0
        return
      }
      show(spreadAt(position + Math.sign(delta) * step))
      frame = requestAnimationFrame(follow)
    }

    function readScroll() {
      const distance = section.offsetHeight - panel.offsetHeight
      if (distance <= 0 || reduced.matches || drag?.moving) return
      const offset = panel.getBoundingClientRect().top - section.getBoundingClientRect().top
      const next = scrollPosition(clamp(offset / distance) * last)
      if (next === goal) return
      goal = next
      if (manual) stop()
      if (offset <= 0 || offset >= distance) {
        stop()
        show(resting(goal))
      } else if (!frame) {
        previousTime = performance.now()
        frame = requestAnimationFrame(follow)
      }
    }

    function go(next) {
      if (next < 0 || next > last || (manual && next === goal)) return
      const index = visible(current)
      const sameSheet = current.from !== current.to && (next === current.from || next === current.to)
      if (next === index && !sameSheet && goal === next) return
      stop()
      goal = next

      // Align a button or swipe with its flat interval in the scroll track.
      const distance = section.offsetHeight - panel.offsetHeight
      if (distance > 0) {
        const inset = parseFloat(getComputedStyle(panel).top)
        window.scrollBy({ top: section.getBoundingClientRect().top - inset + distance * next / last, behavior: 'instant' })
      }
      if (reduced.matches || (next === index && !sameSheet)) {
        show(resting(next))
        return
      }

      const from = sameSheet ? current.from : Math.min(index, next)
      const to = sameSheet ? current.to : Math.max(index, next)
      const initial = sameSheet ? current.progress : Number(index === to)
      const target = Number(next === to)
      const duration = 1750 * Math.sqrt(Math.abs(target - initial))
      const started = performance.now()
      manual = true
      function tick(now) {
        const t = clamp((now - started) / duration)
        if (t >= 1 || !duration) {
          show(resting(next))
          stop()
          return
        }
        const progress = initial + (target - initial) * t * t * (3 - 2 * t)
        show({ from, to, progress })
        frame = requestAnimationFrame(tick)
      }
      frame = requestAnimationFrame(tick)
    }
    navigate.current = go

    let wheelAt = 0
    let wheelDistance = 0
    let turned = false
    function wheel(event) {
      if (event.ctrlKey || Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return
      event.preventDefault()
      if (event.timeStamp - wheelAt > 200 || event.deltaX * wheelDistance < 0) {
        turned = false
        wheelDistance = 0
      }
      wheelAt = event.timeStamp
      wheelDistance += event.deltaX * (event.deltaMode === 1 ? 16 : 1)
      if (!turned && Math.abs(wheelDistance) >= 45) {
        turned = true
        go(adjacent(current, Math.sign(wheelDistance)))
      }
    }

    function begin(event) {
      if (!event.isPrimary || event.button !== 0) return
      const rect = binding.getBoundingClientRect()
      const corner = event.clientY > rect.bottom - 80 &&
        (event.clientX > rect.right - 80 ? 1 : event.clientX < rect.left + 80 ? -1 : 0)
      drag = { x: event.clientX, y: event.clientY, id: event.pointerId, corner, width: rect.width }
      binding.setPointerCapture(event.pointerId)
    }

    function move(event) {
      if (event.pointerId !== drag?.id) return
      const dx = drag.x - event.clientX
      if (!drag.moving) {
        if (Math.abs(dx) < Math.max(7, Math.abs(event.clientY - drag.y))) return
        stop()
        drag.moving = true
        drag.page = current
        drag.index = visible(current)
      }
      if (!reduced.matches) {
        const distance = dx / (drag.width * .9)
        if (drag.page.from !== drag.page.to) {
          show({ ...drag.page, progress: clamp(drag.page.progress + distance) })
        } else {
          const position = drag.index + Math.max(-1, Math.min(1, distance))
          show(spreadAt(Math.max(0, Math.min(last, position))))
        }
      }
    }

    function finish(event) {
      if (event.pointerId !== drag?.id) return
      const { x, moving, index, corner, page } = drag
      drag = null
      const dx = x - event.clientX
      const direction = Math.sign(dx)
      if (!moving) {
        if (event.type === 'pointerup' && corner && Math.abs(dx) < 7) go(adjacent(current, corner))
        return
      }
      const next = event.type === 'pointercancel' || Math.abs(dx) < 40 ? index : adjacent(page, direction)
      go(Math.max(0, Math.min(last, next)))
    }

    function reset() {
      stop()
      drag = null
      const index = visible(current)
      show(resting(index))
      goal = index
      readScroll()
    }

    const events = { pointerdown: begin, pointermove: move, pointerup: finish, pointercancel: finish, wheel }
    for (const [name, handler] of Object.entries(events)) binding.addEventListener(name, handler)
    window.addEventListener('scroll', readScroll, { passive: true })
    window.addEventListener('resize', readScroll)
    reduced.addEventListener('change', reset)
    readScroll()
    return () => {
      stop()
      for (const [name, handler] of Object.entries(events)) binding.removeEventListener(name, handler)
      window.removeEventListener('scroll', readScroll)
      window.removeEventListener('resize', readScroll)
      reduced.removeEventListener('change', reset)
    }
  }, [last])

  return {
    track, stage, book, page, index: visible(page),
    previous: adjacent(page, -1), next: adjacent(page, 1),
    go: target => navigate.current?.(target),
  }
}
