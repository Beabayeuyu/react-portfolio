import { useEffect, useRef, useState } from 'react'
import { useLanguage } from '../LanguageContext.jsx'
import { useScrollSpy } from '../hooks/useScrollSpy.js'
import { EMAIL, GITHUB_URL, WHATSAPP_URL } from '../site.js'

const NAV_ITEMS = [
  { id: 'home', key: 'nav_home' },
  { id: 'about', key: 'nav_about' },
  { id: 'skills', key: 'nav_skills' },
  { id: 'experience', key: 'nav_exp' },
  { id: 'projects', key: 'nav_projects' },
  { id: 'education', key: 'nav_edu' },
  { id: 'contact', key: 'nav_contact' },
]

const NAV_IDS = NAV_ITEMS.map((item) => item.id)

export default function Nav() {
  const { t, lang, setLang } = useLanguage()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const active = useScrollSpy(NAV_IDS)

  const sheetRef = useRef(null)
  const burgerRef = useRef(null)
  const wasOpen = useRef(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  /* Lock the page and keep the html class used by the CSS animations in sync. */
  useEffect(() => {
    document.documentElement.classList.toggle('menu-open', open)
    document.body.style.overflow = open ? 'hidden' : ''

    return () => {
      document.documentElement.classList.remove('menu-open')
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    const onResize = () => {
      if (window.innerWidth > 1080) setOpen(false)
    }

    document.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)

    return () => {
      document.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  /* Move focus into the sheet, trap Tab inside it, and restore focus on close. */
  useEffect(() => {
    if (!open) {
      if (wasOpen.current) burgerRef.current?.focus()
      wasOpen.current = false
      return
    }

    wasOpen.current = true
    const sheet = sheetRef.current
    if (!sheet) return

    const focusables = () => Array.from(sheet.querySelectorAll('a[href]'))

    /* Wait one frame so the sheet is rendered/focusable before moving focus. */
    const frame = requestAnimationFrame(() => focusables()[0]?.focus())

    const onKeyDown = (event) => {
      if (event.key !== 'Tab') return

      const items = focusables()
      if (!items.length) return

      const first = items[0]
      const last = items[items.length - 1]

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    sheet.addEventListener('keydown', onKeyDown)
    return () => {
      cancelAnimationFrame(frame)
      sheet.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  const closeMenu = () => setOpen(false)
  const toggleMenu = () => setOpen((prev) => !prev)

  return (
    <>
      <header className={`nav${scrolled ? ' scrolled' : ''}`}>
        <div className="wrap nav-inner">
          <a className="brand" href="#home" aria-label={`M. Bayu Adi Putra — ${t('nav_home')}`}>
            <span className="brand-mark" aria-hidden="true">MB</span>
            <span className="brand-text">
              M. Bayu Adi Putra
              <small>Technical Operations</small>
            </span>
          </a>

          <nav className="nav-links" aria-label={t('nav_main_label')}>
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={active === item.id ? 'active' : undefined}
                aria-current={active === item.id ? 'page' : undefined}
              >
                {t(item.key)}
              </a>
            ))}
          </nav>

          <div className="nav-right">
            <div className="lang" role="group" aria-label="Language">
              {['id', 'en'].map((code) => (
                <button
                  key={code}
                  type="button"
                  className={lang === code ? 'active' : undefined}
                  aria-pressed={lang === code}
                  onClick={() => setLang(code)}
                >
                  {code.toUpperCase()}
                </button>
              ))}
            </div>

            <button
              ref={burgerRef}
              type="button"
              className="burger"
              aria-expanded={open}
              aria-controls="sheet"
              aria-label={open ? t('nav_menu_close') : t('nav_menu_open')}
              onClick={toggleMenu}
            >
              <i /><i /><i />
            </button>
          </div>
        </div>
      </header>

      <div className="sheet" id="sheet" ref={sheetRef} aria-hidden={!open}>
        <nav className="sheet-nav" aria-label={t('nav_mobile_label')}>
          {NAV_ITEMS.map((item, index) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              tabIndex={open ? undefined : -1}
              onClick={closeMenu}
            >
              <em>{String(index + 1).padStart(2, '0')}</em>
              <span>{t(item.key)}</span>
            </a>
          ))}
        </nav>

        <div className="sheet-foot">
          <a href={`mailto:${EMAIL}`} tabIndex={open ? undefined : -1}>{EMAIL}</a>
          <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" tabIndex={open ? undefined : -1}>GitHub</a>
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" tabIndex={open ? undefined : -1}>WhatsApp</a>
        </div>
      </div>
    </>
  )
}
