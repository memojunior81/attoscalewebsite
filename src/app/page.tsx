import { Hero } from '@/components/sections/Hero'
import { TrustBar } from '@/components/sections/TrustBar'
import { Services } from '@/components/sections/Services'
import { WhyAttoS } from '@/components/sections/WhyAttoS'
import { LiveStats } from '@/components/sections/LiveStats'
import { GlobeSection } from '@/components/sections/GlobeSection'
import { Industries } from '@/components/sections/Industries'
import { Stories } from '@/components/sections/Stories'
import { Team } from '@/components/sections/Team'
import { Gallery } from '@/components/sections/Gallery'
import { Journey } from '@/components/sections/Journey'
import { Resources } from '@/components/sections/Resources'
import { Contact } from '@/components/sections/Contact'

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBar />
      <Services />
      <WhyAttoS />
      <LiveStats />
      <GlobeSection />
      <Industries />
      <Stories />
      <Team />
      <Gallery />
      <Journey />
      <Resources />
      <Contact />
    </>
  )
}
