import { useTranslation } from 'react-i18next'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Timeline from './components/Timeline'
import Gallery from './components/Gallery'
import Campaign from './components/Campaign'
import Quotes from './components/Quotes'
import Footer from './components/Footer'

function App() {
  const { i18n } = useTranslation()
  const isBn = i18n.language === 'bn'

  return (
    <div className={isBn ? 'font-bangla' : ''}>
      <Navbar />
      <Hero />
      <About />
      <Timeline />
      <Gallery />
      <Campaign />
      <Quotes />
      <Footer />
    </div>
  )
}

export default App
