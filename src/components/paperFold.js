const degrees = radians => radians * 180 / Math.PI

// Pull the bottom-right tip across the spread on an arc. The fold is the
// perpendicular bisector between the original tip and the point being held.
// All distances here are in the coordinate system of the right-hand page.
export function paperFold(progress, width, height) {
  const travel = 2 * width * progress
  const lift = Math.min(width * .57, height * .54) * Math.sin(Math.PI * progress) * (1 - progress) ** 1.45
  const angle = Math.atan2(lift, travel)
  const radius = Math.hypot(travel, lift) / 2
  const bottom = radius / Math.cos(angle)
  const side = radius / Math.max(.00001, Math.sin(angle))
  const top = Math.max(0, bottom - height * Math.tan(angle))
  const edge = Math.max(0, height - side)
  const weight = Math.sin(Math.PI * progress)
  const band = Math.min(radius, width * .19 * Math.sqrt(weight))
  const shade = 0.12 + weight * .2
  const fold = degrees(angle)
  const tint = Math.min(.14, (1 - progress) * .5)

  return {
    front: {
      clipPath: `polygon(0 0, ${width - top}px 0, ${width - top}px ${edge}px, ${width - bottom}px 100%, 0 100%)`,
      '--crease': `linear-gradient(${270 + fold}deg, #57310a70 ${radius}px, #63401730 ${radius + band * .55}px, transparent ${radius + 2 * band}px)`,
    },
    back: {
      clipPath: `polygon(0 ${edge}px, ${top}px ${edge}px, ${bottom}px 100%, 0 100%)`,
      transform: `translate(${width - travel}px, ${-lift}px) rotate(${2 * fold}deg)`,
      '--crease': `linear-gradient(${90 - fold}deg, rgb(108 73 23 / ${tint}), transparent ${radius - band}px, #fffef6a3 ${radius - band * .53}px, #af895124 ${radius - band * .14}px, #54361469 ${radius}px)`,
    },
    shadow: {
      filter: `drop-shadow(${-band * .11}px ${band * .14}px ${2 + band * .15}px rgb(65 39 14 / ${shade}))`,
    },
  }
}
