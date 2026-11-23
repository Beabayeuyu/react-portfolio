import { useEffect, useRef } from 'react'
import { hasFinePointer, prefersReducedMotion } from '../motion.js'

/** Subtle 3D tilt that follows the pointer on desktop devices. */
export function useTilt() {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el || prefersReducedMotion() || !hasFinePointer()) return

    const onMove = (event) => {
      const rect = el.getBoundingClientRect()
      const px = (event.clientX - rect.left) / rect.width - 0.5
      const py = (event.clientY - rect.top) / rect.height - 0.5
      el.style.transform =
        `perspective(900px) rotateX(${(-py * 3.2).toFixed(2)}deg) ` +
        `rotateY(${(px * 3.2).toFixed(2)}deg) translateY(-4px)`
    }

    const onLeave = () => {
      el.style.transform = ''
    }

    el.addEventListener('pointermove', onMove)
    el.addEventListener('pointerleave', onLeave)
    return () => {
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return ref
}
