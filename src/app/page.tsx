import Nav from '@/components/Nav'
import ScrollObserver from '@/components/ScrollObserver'
import CursorGlow from '@/components/CursorGlow'
import Hero from '@/components/Hero'
import LiveTicker from '@/components/LiveTicker'
import Why from '@/components/Why'
import Features from '@/components/Features'
import Pricing from '@/components/Pricing'
import Testimonials from '@/components/Testimonials'
import Faq from '@/components/Faq'
import Cta from '@/components/Cta'
import Footer from '@/components/Footer'

export default function Page() {
  return (
    <div className="momentum">
      <ScrollObserver />
      <CursorGlow />
      <Nav />
      <Hero />
      <LiveTicker />
      <Features />
      <Why />
      <Pricing />
      <Testimonials />
      <Faq />
      <Cta />
      <Footer />
    </div>
  )
}
