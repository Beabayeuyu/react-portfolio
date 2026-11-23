import { useEffect, useState } from 'react'
import { useLanguage } from '../LanguageContext.jsx'
import { prefersReducedMotion } from '../motion.js'
import { Icon } from './Icons.jsx'

export default function ToTop() {
  const { t } = useLanguage()
  const [show, setShow] = useState(false)

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 620)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const toTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    })
  }

  return (
    <button
      className={`to-top${show ? ' show' : ''}`}
      type="button"
      aria-label={t('back_top')}
      onClick={toTop}
    >
      <Icon name="up" size={18} />
    </button>
  )
}
