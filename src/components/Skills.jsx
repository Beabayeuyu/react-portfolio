import { useLanguage } from '../LanguageContext.jsx'
import { useTilt } from '../hooks/useTilt.js'
import { Icon } from './Icons.jsx'

const CATEGORIES = [
  {
    num: '01',
    icon: 'layers',
    title: 'cat1_t',
    desc: 'cat1_d',
    tags: ['Linux', 'Windows', 'macOS', 'Kubernetes', 'Kibana'],
  },
  {
    num: '02',
    icon: 'code',
    title: 'cat2_t',
    desc: 'cat2_d',
    tags: ['HTML', 'CSS', 'JavaScript', 'Node.js'],
  },
  {
    num: '03',
    icon: 'db',
    title: 'cat3_t',
    desc: 'cat3_d',
    tags: ['SQL Server', 'MySQL', 'PostgreSQL', 'Oracle', 'SQLyog'],
  },
  {
    num: '04',
    icon: 'tools',
    title: 'cat4_t',
    desc: 'cat4_d',
    tags: ['Postman', 'POS System', 'Mobile Apps', 'E-Commerce', 'CMS Portal', 'Scrum'],
  },
]

/** Derived from the categories above so the marquee can never drift out of sync. */
const STACK = [...new Set(CATEGORIES.flatMap((category) => category.tags))]

function SkillCard({ item, delay }) {
  const { t } = useLanguage()
  const ref = useTilt()

  return (
    <article ref={ref} className="skill-card card hoverable reveal" style={{ '--d': `${delay}ms` }}>
      <span className="skill-num" aria-hidden="true">{item.num}</span>
      <span className="skill-ico"><Icon name={item.icon} size={20} /></span>
      <h3>{t(item.title)}</h3>
      <p>{t(item.desc)}</p>
      <div className="tags">
        {item.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}
      </div>
    </article>
  )
}

export default function Skills() {
  const { t } = useLanguage()

  return (
    <section id="skills" aria-labelledby="skills-title">
      <div className="wrap">
        <div className="sec-head reveal">
          <span className="sec-label">
            <b aria-hidden="true">02</b>
            <span>{t('skills_label')}</span>
          </span>
          <h2 className="sec-title" id="skills-title">{t('skills_title')}</h2>
          <p className="sec-sub">{t('skills_sub')}</p>
        </div>

        <div className="skill-grid">
          {CATEGORIES.map((item, index) => (
            <SkillCard key={item.num} item={item} delay={index * 80} />
          ))}
        </div>

        <div className="marquee reveal" aria-hidden="true" style={{ '--d': '120ms' }}>
          <div className="marquee-track">
            {[...STACK, ...STACK].map((tag, index) => (
              <span key={`${tag}-${index}`}>{tag}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
