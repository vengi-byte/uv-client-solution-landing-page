import Nav from './components/Nav'
import Hero from './components/Hero'
import ProblemSection from './components/ProblemSection'
import HowItWorks from './components/HowItWorks'
import BeforeAfter from './components/BeforeAfter'
import ExampleJourney from './components/ExampleJourney'
import Services from './components/Services'
import Industries from './components/Industries'
import WhyUV from './components/WhyUV'
import Offer from './components/Offer'
import FAQ from './components/FAQ'
import FinalCTA from './components/FinalCTA'
import Footer from './components/Footer'
import StickyMobileCTA from './components/StickyMobileCTA'

export default function App() {
  return (
    <div className="overflow-x-hidden pb-20 lg:pb-0">
      <Nav />
      <main>
        <Hero />
        <ProblemSection />
        <HowItWorks />
        <BeforeAfter />
        <ExampleJourney />
        <Services />
        <Industries />
        <WhyUV />
        <Offer />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
      <StickyMobileCTA />
    </div>
  )
}
