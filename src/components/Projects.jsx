import { useLanguage } from '../LanguageContext.jsx'
import { useTilt } from '../hooks/useTilt.js'
import { GITHUB_HANDLE, GITHUB_URL } from '../site.js'
import { Icon } from './Icons.jsx'

const PROJECTS = [
  {
    id: 'alfamind',
    mark: 'Alfamind',
    kind: 'Retail / POS',
    title: 'Alfamind V3 & V4',
    desc: 'p1_d',
    tags: ['Mobile Apps', 'Portal','E-Commerce', 'Operations'],
    cover: { '--c1': 'rgba(45,226,242,.3)', '--c2': 'rgba(124,92,255,.3)' },
  },
  {
    id: 'mind-stores',
    mark: 'Mindstore',
    kind: 'Retail / Support',
    title: 'Mind Stores',
    desc: 'p2_d',
    tags: ['Mobile Apps', 'Portal', 'Troubleshooting', 'Ops'],
    cover: { '--c1': 'rgba(124,92,255,.32)', '--c2': 'rgba(45,226,242,.26)' },
  },
  {
    id: 'Neosoft-POS',
    mark: 'Neosoft',
    kind: 'Retail / Support',
    title: 'Neosoft POS',
    desc: 'p4_d',
    tags: ['POS', 'Troubleshooting', 'Ops', 'Project Management'],
    cover: { '--c1': 'rgba(124,92,255,.32)', '--c2': 'rgba(45,226,242,.26)' },
  },
  {
    id: 'github',
    mark: 'Github',
    kind: 'Code',
    title: `GitHub — ${GITHUB_HANDLE}`,
    desc: 'p3_d',
    tags: ['Node.js', 'JavaScript', 'Open Source'],
    cover: { '--c1': 'rgba(52,211,153,.24)', '--c2': 'rgba(45,226,242,.28)' },
    link: GITHUB_URL,
  }
]

function ProjectCard({ project, delay }) {
  const { t } = useLanguage()
  const ref = useTilt()

  return (
    <article ref={ref} className="proj-card card hoverable reveal" style={{ '--d': `${delay}ms` }}>
      <div className="p-cover" style={project.cover} aria-hidden="true">
        <span className="p-mark">{project.mark}</span>
        <span className="p-kind">{project.kind}</span>
      </div>

      <div className="proj-body">
        <h3>{project.title}</h3>
        <p>{t(project.desc)}</p>

        <div className="proj-tags">
          {project.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}
        </div>

        {project.link ? (
          <a className="proj-link" href={project.link} target="_blank" rel="noopener noreferrer">
            <span>{t('p3_link')}</span>
            <Icon name="ext" size={14} />
          </a>
        ) : (
          <span className="proj-link" style={{ color: '#8496AE' }}>{t('proj_pro')}</span>
        )}
      </div>
    </article>
  )
}

export default function Projects() {
  const { t } = useLanguage()

  return (
    <section id="projects" aria-labelledby="projects-title">
      <div className="wrap">
        <div className="sec-head reveal">
          <span className="sec-label">
            <b aria-hidden="true">04</b>
            <span>{t('proj_label')}</span>
          </span>
          <h2 className="sec-title" id="projects-title">{t('proj_title')}</h2>
          <p className="sec-sub">{t('proj_sub')}</p>
        </div>

        <div className="proj-grid">
          {PROJECTS.map((project, index) => (
            <ProjectCard key={project.id} project={project} delay={index * 90} />
          ))}
        </div>
      </div>
    </section>
  )
}
