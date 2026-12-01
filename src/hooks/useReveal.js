import { useEffect } from 'react'

/** Adds the `.in` class to every `.reveal` element as it enters the viewport. */
export function useReveal() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll('.reveal'))

    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('in'))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          entry.target.classList.add('in')
          observer.unobserve(entry.target)
        })
      },
      /*
       * threshold 0 = reveal as soon as a single pixel is visible.
       * A ratio-based threshold would never be reached by elements taller
       * than the viewport (long timeline on small screens).
       */
      { threshold: 0, rootMargin: '0px 0px -8% 0px' },
    )

    els.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])
}
