import { useCallback, useEffect, useState } from 'react'
import { Preloader, Navbar, ScrollProgress, Cursor } from './components/Chrome'
import HeroSection from './components/HeroSection'
import AboutSection from './components/AboutSection'
import BusinessEcosystem from './components/BusinessEcosystem'
import RealEstateSection from './components/RealEstateSection'
import WorkBoothSection from './components/WorkBoothSection'
import MindsetSection from './components/MindsetSection'
import LeadershipSection from './components/LeadershipSection'
import JourneyTimeline from './components/JourneyTimeline'
import VisualArchive from './components/VisualArchive'
import ContactSection from './components/ContactSection'
import { FinalSection, FooterSection } from './components/FinalAndFooter'
import { initSmooth, lockScroll, unlockScroll, ScrollTrigger } from './lib/smooth'

export default function App() {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    initSmooth(); lockScroll()
    const t = setTimeout(() => ScrollTrigger.refresh(), 1500)
    const onLoad = () => ScrollTrigger.refresh()
    addEventListener('load', onLoad)
    return () => { clearTimeout(t); removeEventListener('load', onLoad) }
  }, [])

  const done = useCallback(() => { setReady(true); unlockScroll(); setTimeout(() => ScrollTrigger.refresh(), 300) }, [])

  return (
    <>
      <a href="#about" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded focus:bg-ember focus:px-4 focus:py-2 focus:text-midnight">Skip to content</a>
      {!ready && <Preloader onDone={done} />}
      <ScrollProgress />
      <Cursor />
      <Navbar />
      <main>
        <HeroSection ready={ready} />
        <AboutSection />
        <BusinessEcosystem />
        <RealEstateSection />
        <WorkBoothSection />
        <MindsetSection />
        <LeadershipSection />
        <JourneyTimeline />
        <VisualArchive />
        <ContactSection />
        <FinalSection />
      </main>
      <FooterSection />
    </>
  )
}

