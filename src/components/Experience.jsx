import { useLanguage } from '../LanguageContext.jsx'

const COMPANY_NOTE = { color: '#74839B', fontWeight: 400, fontSize: '.85em' }

const JOBS = [
  {
    id: 'e1',
    company: 'PT Tiga Akar Mimpi — Mind Stores',
    current: true,
    date: 'e1_date',
    role: 'e1_role',
    bullets: ['e1_b1', 'e1_b2', 'e1_b3', 'e1_b4'],
  },
  {
    id: 'e2',
    company: 'PT Neosoft Teknologi Asia',
    date: 'e2_date',
    role: 'e2_role',
    bullets: ['e2_b1', 'e2_b2', 'e2_b3'],
    extra: { lab: 'lab_also', text: 'e2_extra', mini: 'Alfamind V3/V4' },
  },
  {
    id: 'e3',
    company: 'PT Meteor Inovasi Digital',
    date: 'e3_date',
    role: 'e3_role',
    bullets: ['e3_b1', 'e3_b2'],
    extra: { lab: 'lab_assign', label: 'PT Axiata Digital Services Indonesia' },
  },
  {
    id: 'e4',
    company: 'PT Samafitro',
    note: '(Member of Asaba Group)',
    date: 'e4_date',
    role: 'e4_role',
    bullets: ['e4_b1', 'e4_b2'],
  },
  {
    id: 'e5',
    company: 'Yuyugaming',
    note: 'Rising Force Online',
    date: 'e5_date',
    role: 'e5_role',
    bullets: ['e5_b1', 'e5_b2'],
  },
]

function Job({ job, delay }) {
  const { t } = useLanguage()

  return (
    <article
      className={`tl-item card${job.current ? ' current' : ''} reveal`}
      style={{ '--d': `${delay}ms` }}
    >
      <div className="tl-date">
        <span>{t(job.date)}</span>
        {job.current && (
          <span className="badge-now">
            <i />
            <span>{t('badge_now')}</span>
          </span>
        )}
      </div>

      <h3>
        {job.company}
        {job.note && <> <span style={COMPANY_NOTE}>{job.note}</span></>}
      </h3>

      <p className="tl-role">{t(job.role)}</p>

      <ul className="tl-list">
        {job.bullets.map((key) => <li key={key}>{t(key)}</li>)}
      </ul>

      {job.extra && (
        <div className="tl-extra">
          <span className="lab">{t(job.extra.lab)}</span>
          <span>{job.extra.text ? t(job.extra.text) : job.extra.label}</span>
          {job.extra.mini && <span className="mini">{job.extra.mini}</span>}
        </div>
      )}
    </article>
  )
}

export default function Experience() {
  const { t } = useLanguage()

  return (
    <section id="experience" aria-labelledby="experience-title">
      <div className="wrap">
        <div className="sec-head reveal">
          <span className="sec-label">
            <b aria-hidden="true">03</b>
            <span>{t('exp_label')}</span>
          </span>
          <h2 className="sec-title" id="experience-title">{t('exp_title')}</h2>
          <p className="sec-sub">{t('exp_sub')}</p>
        </div>

        <div className="timeline">
          {JOBS.map((job, index) => (
            <Job key={job.id} job={job} delay={index * 80} />
          ))}
        </div>
      </div>
    </section>
  )
}
