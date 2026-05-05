import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Problems from './components/Problems'
import Solution from './components/Solution'
import Services from './components/Services'
import Process from './components/Process'
import Results from './components/Results'
import Testimonials from './components/Testimonials'
import CtaBlock from './components/CtaBlock'
import Contacts from './components/Contacts'
import MobileCta from './components/MobileCta'

function App() {
  return (
    <div className="text-slate-900">
      <Header />
      <main className="mx-auto max-w-6xl px-5 pb-28 pt-24 md:px-8 md:pt-28">
        <Hero />
        <About />
        <Problems />
        <Solution />
        <Services />
        <Process />
        <Results />
        <Testimonials />
        <CtaBlock />
        <Contacts />
      </main>
      <MobileCta />
    </div>
  )
}

export default App
