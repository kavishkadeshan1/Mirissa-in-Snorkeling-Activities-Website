import Hero from '../components/Hero'
import AboutSection from '../components/AboutSection'
import ToursSection from '../components/ToursSection'
import GallerySection from '../components/GallerySection'
import ReviewsSection from '../components/ReviewsSection'
import WhyChooseUs from '../components/WhyChooseUs'
import Destinations from '../components/Destinations'
import FAQ from '../components/FAQ'
import ContactSection from '../components/ContactSection'

function Home() {
  return (
    <div>
      <Hero />
      <AboutSection />
      <ToursSection />
      <GallerySection />
      <ReviewsSection />
      <WhyChooseUs />
      <Destinations />
      <FAQ />
      <ContactSection />
    </div>
  )
}

export default Home
