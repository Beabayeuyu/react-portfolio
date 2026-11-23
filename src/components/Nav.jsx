import { useEffect, useState } from 'react'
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

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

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

  const closeMenu = () => {
    document.documentElement.classList.remove('menu-open')
    document.body.style.overflow = ''
    setOpen(false)
  }

  const toggleMenu = () => setOpen((prev) => !prev)

  return (
    <>
      <header className={`nav${scrolled ? ' scrolled' : ''}`}>
        <div className="wrap nav-inner">
          <a className="brand" href="#home" aria-label="M. Bayu Adi Putra — Beranda">
            <span className="brand-mark" aria-hidden="true">MB</span>
            <span className="brand-text">
              M. Bayu Adi Putra
              <small>Technical Operations</small>
            </span>
          </a>

          <nav className="nav-links" aria-label="Navigasi utama">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={active === item.id ? 'active' : undefined}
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
              type="button"
              className="burger"
              aria-expanded={open}
              aria-controls="sheet"
              aria-label={open ? 'Tutup menu' : 'Buka menu'}
              onClick={toggleMenu}
            >
              <i /><i /><i />
            </button>
          </div>
        </div>
      </header>

      <div className="sheet" id="sheet" aria-hidden={!open}>
        <nav className="sheet-nav" aria-label="Navigasi mobile">
          {NAV_ITEMS.map((item, index) => (
            <a key={item.id} href={`#${item.id}`} onClick={closeMenu}>
              <em>{String(index + 1).padStart(2, '0')}</em>
              <span>{t(item.key)}</span>
            </a>
          ))}
        </nav>
        <div className="sheet-foot">
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <a href={GITHUB_URL} target="_blank" rel="noopener">GitHub</a>
          <a href={WHATSAPP_URL} target="_blank" rel="noopener">WhatsApp</a>
        </div>
      </div>
    </>
  )
}
