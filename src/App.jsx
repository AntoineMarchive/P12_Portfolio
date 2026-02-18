import Header from './components/Header/Header'
import Hero from './components/Hero/Hero'
import Profile from './components/Profile/Profile'
import TechSR from './components/TechSR/TechSR'
import Skills from './components/Skills/Skills'
import Projects from './components/Projects/Projects'
import Footer from './components/Footer/Footer'
import './styles/main.scss'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Profile />
        <TechSR />
        <Skills />
        <Projects />
      </main>
      <Footer />
    </>
  )
}
