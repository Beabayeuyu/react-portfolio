import { useLanguage } from '../LanguageContext.jsx'
import { EMAIL, GITHUB_URL } from '../site.js'

export default function Footer() {
  const { t } = useLanguage()
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="wrap footer-inner">
        <p className="mono" style={{ margin: 0 }}>© {year} M. Bayu Adi Putra</p>
        <p className="mono" style={{ margin: 0 }}>{t('footer_note')}</p>
        <div className="footer-links">
          <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href={`mailto:${EMAIL}`}>Email</a>
          <a href="#home">{t('footer_top')}</a>
        </div>
      </div>
    </footer>
  )
}
