import { useEffect, useRef } from 'react'
import { hasFinePointer, prefersReducedMotion } from '../motion.js'

const COLORS = ['45,226,242', '124,92,255', '124,240,255', '232,121,249']

/* Line alpha is quantised into a handful of prebuilt colour strings so the
   render loop never allocates a new `rgba(...)` string per connection. */
const LINK_DISTANCE_SQ = 15000
const LINK_ALPHA = 0.15
const LINK_STEPS = 10
const LINK_COLORS = Array.from({ length: LINK_STEPS + 1 }, (_, step) =>
  `rgba(124,240,255,${((step / LINK_STEPS) * LINK_ALPHA).toFixed(3)})`,
)

export default function Background() {
  const canvasRef = useRef(null)
  const glowRef = useRef(null)

  /* Particle field */
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || !canvas.getContext) return

    const ctx = canvas.getContext('2d')
    const reduced = prefersReducedMotion()

    let dpr = 1
    let width = 0
    let height = 0
    let points = []
    let raf = null
    let resizeTimer = null

    function size() {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const count = width < 600 ? 20 : width < 1024 ? 34 : 54
      points = []
      for (let i = 0; i < count; i++) {
        const c = COLORS[Math.floor(Math.random() * COLORS.length)]
        points.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.22,
          vy: (Math.random() - 0.5) * 0.22,
          r: Math.random() * 1.3 + 0.5,
          fill: `rgba(${c},.55)`,
        })
      }
    }

    function draw() {
      ctx.clearRect(0, 0, width, height)

      for (let i = 0; i < points.length; i++) {
        const p = points[i]
        p.x += p.vx
        p.y += p.vy
        if (p.x < -12) p.x = width + 12
        if (p.x > width + 12) p.x = -12
        if (p.y < -12) p.y = height + 12
        if (p.y > height + 12) p.y = -12
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = p.fill
        ctx.fill()
      }

      /* Connecting lines only on the lower particle counts (phones/tablets):
         the O(n²) pass is not worth it on wide screens. */
      if (points.length <= 40) {
        ctx.lineWidth = 1
        for (let i = 0; i < points.length; i++) {
          for (let j = i + 1; j < points.length; j++) {
            const a = points[i]
            const b = points[j]
            const dx = a.x - b.x
            const dy = a.y - b.y
            const d2 = dx * dx + dy * dy
            if (d2 < LINK_DISTANCE_SQ) {
              const step = Math.min(
                LINK_STEPS,
                Math.round((1 - d2 / LINK_DISTANCE_SQ) * LINK_STEPS),
              )
              ctx.strokeStyle = LINK_COLORS[step]
              ctx.beginPath()
              ctx.moveTo(a.x, a.y)
              ctx.lineTo(b.x, b.y)
              ctx.stroke()
            }
          }
        }
      }
    }

    function loop() {
      draw()
      raf = requestAnimationFrame(loop)
    }

    function start() {
      if (!raf) raf = requestAnimationFrame(loop)
    }

    function stop() {
      if (raf) {
        cancelAnimationFrame(raf)
        raf = null
      }
    }

    size()
    if (reduced) draw()
    else start()

    const onResize = () => {
      clearTimeout(resizeTimer)
      resizeTimer = setTimeout(() => {
        stop()
        size()
        if (reduced) draw()
        else start()
      }, 220)
    }

    const onVisibility = () => {
      if (document.hidden) {
        stop()
      } else if (reduced) {
        draw()
      } else {
        start()
      }
    }

    window.addEventListener('resize', onResize)
    document.addEventListener('visibilitychange', onVisibility)

    return () => {
      stop()
      clearTimeout(resizeTimer)
      window.removeEventListener('resize', onResize)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  /* Cursor glow */
  useEffect(() => {
    const glow = glowRef.current
    if (!glow || prefersReducedMotion() || !hasFinePointer()) return

    let targetX = window.innerWidth * 0.5
    let targetY = window.innerHeight * 0.3
    let x = targetX
    let y = targetY
    let raf = null

    function loop() {
      x += (targetX - x) * 0.14
      y += (targetY - y) * 0.14
      glow.style.transform = `translate3d(${x}px,${y}px,0)`
      if (Math.abs(targetX - x) > 0.4 || Math.abs(targetY - y) > 0.4) {
        raf = requestAnimationFrame(loop)
      } else {
        raf = null
      }
    }

    const onMove = (event) => {
      targetX = event.clientX
      targetY = event.clientY
      glow.style.opacity = '1'
      if (!raf) raf = requestAnimationFrame(loop)
    }

    const onLeave = () => {
      glow.style.opacity = '0'
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerleave', onLeave)

    return () => {
      if (raf) cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return (
    <>
      <canvas ref={canvasRef} className="bg-canvas" aria-hidden="true" />
      <div ref={glowRef} className="glow" aria-hidden="true" />
      <div className="noise" aria-hidden="true" />
    </>
  )
}
