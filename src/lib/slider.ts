/** Wires prev/next arrows to a scroll-snap photo track. Returns go(), for other triggers such as arrow keys. */
export function wireSlider(track: HTMLElement, prev: HTMLButtonElement, next: HTMLButtonElement) {
  const last = track.children.length - 1
  // the slide a running scroll is heading for, so quick clicks add up instead of getting lost mid-scroll
  let to: number | null = null

  const check = () => {
    const w = track.clientWidth
    if (!w) return
    if (to !== null && Math.abs(track.scrollLeft - to * w) <= 1) to = null
    const atStart = track.scrollLeft <= 1
    const atEnd = track.scrollLeft >= track.scrollWidth - w - 1
    const active = document.activeElement
    prev.disabled = atStart
    next.disabled = atEnd
    // a disabled button swallows key presses: hand focus to the arrow that still works
    if (atEnd && !atStart && active === next) prev.focus()
    if (atStart && !atEnd && active === prev) next.focus()
  }

  // 'auto' follows the CSS: smooth, or instant under reduced motion
  const go = (dir: number, behavior: ScrollBehavior = 'auto') => {
    const w = track.clientWidth
    const from = to ?? Math.round(track.scrollLeft / w)
    const slide = Math.min(last, Math.max(0, from + dir))
    if (slide === from) return
    to = slide
    track.scrollTo({ left: slide * w, behavior })
  }

  prev.addEventListener('click', () => go(-1))
  next.addEventListener('click', () => go(1))
  track.addEventListener('scroll', check, { passive: true })
  track.addEventListener('scrollend', () => { to = null })
  new ResizeObserver(check).observe(track)
  check()
  return go
}
