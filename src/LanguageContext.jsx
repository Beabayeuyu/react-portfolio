import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { I18N } from './content.js'

const STORAGE_KEY = 'bayu-lang'
const LanguageContext = createContext(null)

/** Meta tags that must follow the active language. */
function setMeta(attr, key, value) {
  if (!value) return
  const el = document.head.querySelector(`meta[${attr}="${key}"]`)
  if (el) el.setAttribute('content', value)
}

function detectInitialLang() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved === 'id' || saved === 'en') return saved
  } catch {
    /* storage can be blocked */
  }

  if (typeof navigator !== 'undefined' && navigator.language) {
    return navigator.language.toLowerCase().startsWith('en') ? 'en' : 'id'
  }

  return 'id'
}

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(detectInitialLang)

  const dict = I18N[lang] || I18N.id

  const setLang = useCallback((next) => {
    if (I18N[next]) setLangState(next)
  }, [])

  const t = useCallback(
    (key) => {
      const value = dict[key]
      if (value !== undefined) return value

      if (import.meta.env.DEV) {
        console.warn(`[i18n] Missing translation "${key}" for locale "${lang}"`)
      }
      return key
    },
    [dict, lang],
  )

  useEffect(() => {
    const root = document.documentElement
    root.lang = lang
    root.setAttribute('data-lang', lang)

    try {
      localStorage.setItem(STORAGE_KEY, lang)
    } catch {
      /* storage can be blocked */
    }

    if (dict.meta_title) document.title = dict.meta_title

    setMeta('name', 'description', dict.meta_desc)
    setMeta('property', 'og:title', dict.meta_title)
    setMeta('property', 'og:description', dict.meta_desc)
    setMeta('property', 'og:locale', lang === 'id' ? 'id_ID' : 'en_US')
  }, [lang, dict])

  const value = useMemo(
    () => ({ lang, setLang, t, dict }),
    [lang, setLang, t, dict],
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used inside LanguageProvider')
  return ctx
}
