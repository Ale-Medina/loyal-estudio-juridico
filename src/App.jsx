import Header from './components/layout/Header.jsx'
import Footer from './components/layout/Footer.jsx'
import Hero from './components/sections/Hero.jsx'
import Stats from './components/sections/Stats.jsx'
import Team from './components/sections/Team.jsx'
import Areas from './components/sections/Areas.jsx'
import Cases from './components/sections/Cases.jsx'
import Brand from './components/sections/Brand.jsx'
import Contact from './components/sections/Contact.jsx'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Stats />
        <Team />
        <Areas />
        <Cases />
        <Brand />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
