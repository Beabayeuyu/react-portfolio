import { useEffect, useState } from 'react'

/** Tracks which page section is currently crossing the middle of the viewport. */
export function useScrollSpy(ids) {
  const idsKey = ids.join('|')
  const [active, setActive] = useState(ids[0] || '')

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return

    const order = idsKey.split('|')
    const sections = order
      .map((id) => document.getElementById(id))
      .filter(Boolean)

    if (!sections.length) return

    const visible = new Set()

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) visible.add(entry.target.id)
          else visible.delete(entry.target.id)
        })

        const next = order.find((id) => visible.has(id))
        if (next) setActive(next)
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 },
    )

    /* At the very bottom the last section may never cross the band. */
    const onScroll = () => {
      const doc = document.documentElement
      if (window.innerHeight + window.scrollY >= doc.scrollHeight - 2) {
        setActive(order[order.length - 1])
      }
    }

    sections.forEach((section) => observer.observe(section))
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
    }
  }, [idsKey])

  return active
}
