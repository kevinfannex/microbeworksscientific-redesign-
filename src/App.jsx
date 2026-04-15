import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import HeroSection from '@/sections/HeroSection'
import ExploreMicroBlue from '@/sections/ExploreMicroBlue'
import OurTeamSection from '@/sections/OurTeamSection'
import PartnerSection from '@/sections/PartnerSection'
import SupportedBySection from '@/sections/SupportedBySection'

function App() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <ExploreMicroBlue />
        <OurTeamSection />
        <PartnerSection />
        <SupportedBySection />
      </main>
      <Footer />
    </>
  )
}

export default App
