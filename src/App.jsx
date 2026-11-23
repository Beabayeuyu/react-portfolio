import { LanguageProvider, useLanguage } from './LanguageContext.jsx'
import { useReveal } from './hooks/useReveal.js'
import Background from './components/Background.jsx'
import Icons from './components/Icons.jsx'
import Nav from './components/Nav.jsx'
import ScrollProgress from './components/ScrollProgress.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Skills from './components/Skills.jsx'
import Experience from './components/Experience.jsx'
import Projects from './components/Projects.jsx'
import Education from './components/Education.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import ToTop from './components/ToTop.jsx'

function Site() {
  const { t } = useLanguage()
  useReveal()

  return (
    <>
      <a className="skip" href="#main">{t('skip')}</a>
      <ScrollProgress />
      <Background />
      <Icons />
      <Nav />
      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Contact />
      </main>
      <Footer />
      <ToTop />
    </>
  )
}

export default function App() {
  return (
    <LanguageProvider>
      <Site />
    </LanguageProvider>
  )
}
