import { useLanguage } from '../LanguageContext.jsx'
import { EMAIL, PHONE, PHONE_ALT, PHOTO_URL } from '../site.js'

export default function About() {
  const { t } = useLanguage()

  return (
    <section id="about" aria-labelledby="about-title">
      <div className="wrap">
        <div className="sec-head reveal">
          <span className="sec-label">
            <b aria-hidden="true">01</b>
            <span>{t('about_label')}</span>
          </span>
          <h2 className="sec-title" id="about-title">{t('about_title')}</h2>
        </div>

        <div className="about-grid">
          <div className="about-text reveal">
            <p>{t('about_p1')}</p>
            <p>{t('about_p2')}</p>
            <div className="chips">
              {['chip1', 'chip2', 'chip3', 'chip4', 'chip5'].map((key) => (
                <span className="chip" key={key}>
                  <i />
                  <span>{t(key)}</span>
                </span>
              ))}
            </div>
          </div>

          <aside className="profile-card card reveal" style={{ '--d': '120ms' }} aria-label={t('profile_aria')}>
            <div className="profile-head">
              <span className="profile-avatar">
                <img src={PHOTO_URL} alt="" width="44" height="44" loading="lazy" />
              </span>
              <div>
                <b>M. Bayu Adi Putra</b>
                <span>{t('profile_role')}</span>
              </div>
            </div>

            <div className="profile-row">
              <span className="k">{t('row_loc')}</span>
              <span className="v">{t('row_loc_v')}</span>
            </div>
            <div className="profile-row">
              <span className="k">{t('row_mail')}</span>
              <span className="v"><a href={`mailto:${EMAIL}`}>{EMAIL}</a></span>
            </div>
            <div className="profile-row">
              <span className="k">{t('row_phone')}</span>
              <span className="v">{PHONE}<br />{PHONE_ALT}</span>
            </div>
            <div className="profile-row">
              <span className="k">{t('row_status')}</span>
              <span className="v">{t('row_status_v')}</span>
            </div>
            <div className="profile-row">
              <span className="k">{t('row_lang')}</span>
              <span className="v">{t('row_lang_v')}</span>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
