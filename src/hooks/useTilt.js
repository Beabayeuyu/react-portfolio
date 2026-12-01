import { useEffect, useRef } from 'react'
import { hasFinePointer, prefersReducedMotion } from '../motion.js'

/**
 * Subtle 3D tilt that follows the pointer on desktop devices.
 *
 * The tilt is published as CSS custom properties instead of an inline
 * `transform`, so the CSS hover lift (and the reveal animation) can be
 * composed in one place instead of fighting over the same property.
 */
export function useTilt() {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el || prefersReducedMotion() || !hasFinePointer()) return

    let rect = null
    let frame = null
    let px = 0
    let py = 0

    const apply = () => {
      frame = null
      el.style.setProperty('--tilt-x', `${(-py * 3.2).toFixed(2)}deg`)
      el.style.setProperty('--tilt-y', `${(px * 3.2).toFixed(2)}deg`)
    }

    /* Measure once per hover instead of on every pointermove. */
    const onEnter = () => {
      rect = el.getBoundingClientRect()
    }

    const onMove = (event) => {
      if (!rect) rect = el.getBoundingClientRect()
      px = (event.clientX - rect.left) / rect.width - 0.5
      py = (event.clientY - rect.top) / rect.height - 0.5
      if (!frame) frame = requestAnimationFrame(apply)
    }

    const onLeave = () => {
      if (frame) {
        cancelAnimationFrame(frame)
        frame = null
      }
      rect = null
      el.style.removeProperty('--tilt-x')
      el.style.removeProperty('--tilt-y')
    }

    el.addEventListener('pointerenter', onEnter)
    el.addEventListener('pointermove', onMove)
    el.addEventListener('pointerleave', onLeave)

    return () => {
      if (frame) cancelAnimationFrame(frame)
      el.removeEventListener('pointerenter', onEnter)
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return ref
}
