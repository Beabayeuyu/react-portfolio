import { useEffect, useState } from 'react'
import { useLanguage } from '../LanguageContext.jsx'
import { prefersReducedMotion } from '../motion.js'
import { CV_URL, PHOTO_URL } from '../site.js'
import { Icon } from './Icons.jsx'

function useTypedRoles(roles) {
  const [text, setText] = useState(roles[0] || '')

  useEffect(() => {
    setText(roles[0] || '')

    if (prefersReducedMotion()) return

    let index = 0
    let chars = 0
    let deleting = false
    let timer = null

    const step = () => {
      const word = roles[index] || ''
      setText(word.slice(0, chars))

      let delay = 58 + Math.random() * 46

      if (!deleting) {
        if (chars < word.length) {
          chars += 1
        } else {
          deleting = true
          delay = 1600
        }
      } else if (chars > 0) {
        chars -= 1
        delay = 26
      } else {
        deleting = false
        index = (index + 1) % roles.length
        delay = 220
      }

      timer = setTimeout(step, delay)
    }

    step()

    return () => clearTimeout(timer)
  }, [roles])

  return text
}

export default function Hero() {
  const { t } = useLanguage()
  const roles = t('hero_roles')
  const typed = useTypedRoles(roles)

  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <div className="hero-grid">
        <div className="hero-copy">
          <span className="pill reveal">
            <i />
            <span>{t('hero_status')}</span>
          </span>

          <h1 className="reveal" id="hero-title" style={{ '--d': '60ms' }}>
            <span className="hero-greet">{t('hero_greet')}</span>
            <span className="grad">M. Bayu Adi Putra</span>
          </h1>

          <p className="typed-line reveal" style={{ '--d': '110ms' }}>
            <span className="typed-prefix" aria-hidden="true">&gt;</span>
            <span className="typed" aria-hidden="true">{typed}</span>
            <span className="caret" aria-hidden="true" />
            <span className="sr-only">{roles.join(', ')}</span>
          </p>

          <p className="hero-desc reveal" style={{ '--d': '160ms' }}>
            {t('hero_desc')}
          </p>

          <div className="hero-cta reveal" style={{ '--d': '210ms' }}>
            <a className="btn btn-primary" href={CV_URL} download>
              <Icon name="download" />
              <span>{t('hero_cta1')}</span>
            </a>
            <a className="btn btn-ghost" href="#contact">
              <span>{t('hero_cta2')}</span>
              <Icon name="ext" />
            </a>
          </div>

          <div className="stats reveal" style={{ '--d': '260ms' }}>
            <div className="stat"><b>16+</b><span>{t('stat1')}</span></div>
            <div className="stat"><b>5</b><span>{t('stat2')}</span></div>
            <div className="stat"><b>3</b><span>{t('stat3')}</span></div>
          </div>
        </div>

        <div className="hero-media reveal" style={{ '--d': '140ms' }}>
          <div className="photo-ring" aria-hidden="true" />
          <div className="photo-shell">
            <div className="photo-inner">
              <img
                src={PHOTO_URL}
                alt={t('photo_alt')}
                width="494"
                height="640"
                fetchpriority="high"
                decoding="async"
              />
              <span className="scan" aria-hidden="true" />
            </div>
          </div>
          <span className="chip-float a">
            <Icon name="pin" size={13} />
            {t('hero_loc_chip')}
          </span>
          <span className="chip-float b">
            <span className="dot-live" />
            {t('hero_years_chip')}
          </span>
        </div>
      </div>

      <a className="scroll-cue" href="#about" aria-label={t('hero_scroll')}>
        <span aria-hidden="true" />scroll
      </a>
    </section>
  )
}
