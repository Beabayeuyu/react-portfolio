import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { I18N } from './content.js'

const STORAGE_KEY = 'bayu-lang'
const LanguageContext = createContext(null)

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved === 'id' || saved === 'en') return saved
    } catch {
      /* storage can be blocked */
    }
    return 'id'
  })

  const dict = I18N[lang] || I18N.id

  const setLang = useCallback((next) => {
    if (I18N[next]) setLangState(next)
  }, [])

  const t = useCallback((key) => {
    const value = dict[key]
    return value === undefined ? key : value
  }, [dict])

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.setAttribute('data-lang', lang)
    try {
      localStorage.setItem(STORAGE_KEY, lang)
    } catch {
      /* storage can be blocked */
    }
    const meta = document.querySelector('meta[name="description"]')
    if (meta && dict.meta_desc) meta.setAttribute('content', dict.meta_desc)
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
