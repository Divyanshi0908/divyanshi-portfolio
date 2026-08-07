import { Nav } from './components/layout/Nav'
import { Footer } from './components/layout/Footer'
import { Hero } from './components/sections/Hero'
import { Stats } from './components/sections/Stats'
import { Work } from './components/sections/Work'
import { Projects } from './components/sections/Projects'
import { Stack } from './components/sections/Stack'
import { Resume } from './components/sections/Resume'
import { About } from './components/sections/About'
import { Awards } from './components/sections/Awards'
import { Contact } from './components/sections/Contact'

function App() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <Stats />
        <Work />
        <Projects />
        <Stack />
        <Resume />
        <About />
        <Awards />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
