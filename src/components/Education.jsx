import { useLanguage } from '../LanguageContext.jsx'
import { Icon } from './Icons.jsx'

export default function Education() {
  const { t } = useLanguage()

  return (
    <section id="education" aria-labelledby="education-title">
      <div className="wrap">
        <div className="sec-head reveal">
          <span className="sec-label">
            <b aria-hidden="true">05</b>
            <span>{t('edu_label')}</span>
          </span>
          <h2 className="sec-title" id="education-title">{t('edu_title')}</h2>
        </div>

        <div className="edu-grid">
          <article className="edu-card card hoverable reveal">
            <span className="edu-ico"><Icon name="grad" size={20} /></span>
            <div>
              <h3>Al-Hasra Senior High School</h3>
              <p className="edu-meta">{t('edu1_meta')}</p>
              <p className="edu-note">{t('edu1_note')}</p>
            </div>
          </article>

          <article className="edu-card card hoverable reveal" style={{ '--d': '100ms' }}>
            <span className="edu-ico"><Icon name="case" size={20} /></span>
            <div>
              <h3>Universitas Pamulang</h3>
              <p className="edu-meta">{t('edu2_meta')}</p>
              <p className="edu-note">{t('edu2_note')}</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
