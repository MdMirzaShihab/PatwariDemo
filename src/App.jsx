import { useTranslation } from 'react-i18next'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Vision from './components/Vision'
import Timeline from './components/Timeline'
import Gallery from './components/Gallery'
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
      <Vision />
      <Timeline />
      <Gallery />
      <Quotes />
      <Footer />
    </div>
  )
}

export default App
