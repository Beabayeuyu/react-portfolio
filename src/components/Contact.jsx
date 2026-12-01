import { useEffect, useRef, useState } from 'react'
import { useLanguage } from '../LanguageContext.jsx'
import { EMAIL, GITHUB_HANDLE, GITHUB_URL, PHONE, PHONE_ALT, PHONE_TEL, WHATSAPP_URL } from '../site.js'
import { Icon } from './Icons.jsx'

function legacyCopy() {
  const area = document.createElement('textarea')
  area.value = EMAIL
  area.setAttribute('readonly', '')
  area.style.position = 'fixed'
  area.style.top = '-1000px'
  area.style.opacity = '0'
  document.body.appendChild(area)
  area.select()

  let ok = false
  try {
    ok = document.execCommand('copy')
  } catch {
    ok = false
  }

  document.body.removeChild(area)
  return ok
}

export default function Contact() {
  const { t, dict } = useLanguage()
  const [toast, setToast] = useState('')
  const [copied, setCopied] = useState(false)
  const timers = useRef([])

  const clearTimers = () => {
    timers.current.forEach(clearTimeout)
    timers.current = []
  }

  useEffect(() => clearTimers, [])

  const handleCopy = async () => {
    clearTimers()

    let ok = false
    if (navigator.clipboard && navigator.clipboard.writeText) {
      try {
        await navigator.clipboard.writeText(EMAIL)
        ok = true
      } catch {
        ok = false
      }
    }
    if (!ok) ok = legacyCopy()

    setToast(ok ? dict.contact_copied : dict.contact_copyfail)

    if (ok) {
      setCopied(true)
      timers.current.push(setTimeout(() => setCopied(false), 2200))
    }
    timers.current.push(setTimeout(() => setToast(''), 2300))
  }

  return (
    <section id="contact" aria-labelledby="contact-title">
      <div className="wrap">
        <div className="sec-head reveal">
          <span className="sec-label">
            <b aria-hidden="true">06</b>
            <span>{t('contact_label')}</span>
          </span>
          <h2 className="sec-title" id="contact-title">{t('contact_title')}</h2>
          <p className="sec-sub">{t('contact_sub')}</p>
        </div>

        <div className="contact-grid">
          <div className="term reveal">
            <div className="term-bar" aria-hidden="true">
              <i /><i /><i />
              <span>bayu@portfolio:~</span>
            </div>
            <div className="term-body">
              <p className="term-line"><span className="t-p">$</span>{' '}whoami</p>
              <p className="term-out">Technical Operations / Project Manager / Scrum Master</p>
              <p className="term-line"><span className="t-p">$</span>{' '}mail --to</p>

              <div className="mail-row">
                <a className="mail-addr" href={`mailto:${EMAIL}`}>{EMAIL}</a>
                <button className="copy-btn" type="button" onClick={handleCopy}>
                  <Icon name="copy" size={13} />
                  <span>{copied ? dict.contact_copied : t('contact_copy')}</span>
                </button>
              </div>

              <div className="contact-actions">
                <a className="btn btn-primary" href={`mailto:${EMAIL}`}>
                  <Icon name="mail" />
                  <span>{t('contact_cta')}</span>
                </a>
                <a className="btn btn-ghost" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                  <Icon name="wa" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          <div className="contact-list reveal" style={{ '--d': '100ms' }}>
            <a className="c-item" href={`mailto:${EMAIL}`}>
              <span className="c-ico"><Icon name="mail" size={16} /></span>
              <span>
                <span className="k">{t('c_email')}</span>
                <span className="v">{EMAIL}</span>
              </span>
            </a>

            <a className="c-item" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
              <span className="c-ico"><Icon name="wa" size={16} /></span>
              <span>
                <span className="k">WhatsApp</span>
                <span className="v">{PHONE}</span>
              </span>
            </a>

            <a className="c-item" href={`tel:${PHONE_TEL}`}>
              <span className="c-ico"><Icon name="phone" size={16} /></span>
              <span>
                <span className="k">{t('c_phone')}</span>
                <span className="v">{PHONE_ALT}</span>
              </span>
            </a>

            <div className="c-item">
              <span className="c-ico"><Icon name="pin" size={16} /></span>
              <span>
                <span className="k">{t('c_loc')}</span>
                <span className="v">{t('c_loc_v')}</span>
              </span>
            </div>

            <a className="c-item" href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
              <span className="c-ico"><Icon name="github" size={16} /></span>
              <span>
                <span className="k">GitHub</span>
                <span className="v">github.com/{GITHUB_HANDLE}</span>
              </span>
            </a>
          </div>
        </div>
      </div>

      <div className={`toast${toast ? ' show' : ''}`} role="status" aria-live="polite">
        {toast}
      </div>
    </section>
  )
}
