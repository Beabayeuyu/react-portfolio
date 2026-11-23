import { useEffect, useRef } from 'react'

export default function ScrollProgress() {
  const barRef = useRef(null)

  useEffect(() => {
    const bar = barRef.current
    if (!bar) return
    let ticking = false

    const update = () => {
      ticking = false
      const top = window.scrollY || document.documentElement.scrollTop || 0
      const max = document.documentElement.scrollHeight - window.innerHeight
      const ratio = max > 0 ? Math.min(top / max, 1) : 0
      bar.style.transform = `scaleX(${ratio})`
    }

    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(update)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    update()

    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="progress" aria-hidden="true">
      <span ref={barRef} />
    </div>
  )
}
