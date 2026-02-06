import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Award, Users, Shield, Heart } from 'lucide-react'
import Hero from '../components/Hero'
import AboutSection from '../components/AboutSection'
import ToursSection from '../components/ToursSection'
import GallerySection from '../components/GallerySection'
import ReviewsSection from '../components/ReviewsSection'
import WhyChooseUs from '../components/WhyChooseUs'
import Destinations from '../components/Destinations'
import FAQ from '../components/FAQ'
import ContactSection from '../components/ContactSection'
import { useLanguage } from '../context/LanguageContext'
import Seo, { siteMetadata } from '../components/Seo'

function Home() {
  const { t } = useLanguage()

  const highlights = [
    {
      icon: Award,
      title: 'Expert Guides',
      description: 'Local specialists with 10+ years of snorkeling expertise',
      color: 'from-sunset-orange to-orange-500'
    },
    {
      icon: Users,
      title: '5000+ Reviews',
      description: 'Trusted by thousands of international travelers',
      color: 'from-ocean-blue to-blue-500'
    },
    {
      icon: Shield,
      title: '100% Safe',
      description: 'Professional equipment and certified safety protocols',
      color: 'from-turtle-green to-green-500'
    },
    {
      icon: Heart,
      title: 'Sea Turtles',
      description: 'Swim with majestic sea turtles in their natural habitat',
      color: 'from-yellow-500 to-yellow-600'
    }
  ]

  const homeSchema = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': `${siteMetadata.siteUrl}/#home`,
      url: siteMetadata.siteUrl,
      name: 'Mirissa in Snorkeling Activities | Turtle Snorkeling & Tours in Sri Lanka',
      description: 'Book Mirissa in Snorkeling Activities tours with certified local guides. Swim with turtles, try night snorkeling, whale excursions, fishing trips and scuba diving in southern Sri Lanka.',
      inLanguage: 'en',
      isPartOf: {
        '@id': `${siteMetadata.siteUrl}/#website`
      }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'TouristTrip',
      name: 'Mirissa Turtle Snorkeling Experience',
      description: 'Half-day and private snorkeling tours in Mirissa with equipment, insurance, and local skippers.',
      image: siteMetadata.defaultImage,
      offers: [
        {
          '@type': 'Offer',
          name: 'Turtle Snorkeling Tour',
          price: '17',
          priceCurrency: 'USD',
          availability: 'https://schema.org/InStock',
          url: `${siteMetadata.siteUrl}/book`
        },
        {
          '@type': 'Offer',
          name: 'Night Snorkeling Adventure',
          price: '25',
          priceCurrency: 'USD',
          availability: 'https://schema.org/PreOrder',
          url: `${siteMetadata.siteUrl}/book`
        },
        {
          '@type': 'Offer',
          name: 'Whale Snorkeling Experience',
          price: '350',
          priceCurrency: 'USD',
          availability: 'https://schema.org/LimitedAvailability',
          url: `${siteMetadata.siteUrl}/book`
        }
      ],
      provider: {
        '@type': 'LocalBusiness',
        name: siteMetadata.brand,
        telephone: siteMetadata.phone,
        email: siteMetadata.email,
        address: {
          '@type': 'PostalAddress',
          ...siteMetadata.address
        }
      }
    }
  ]

  return (
    <div>
      <Seo
        title="Mirissa in Snorkeling Activities | Exclusive Turtle & Diving Tours Sri Lanka 2025"
        description="🐢 Discover the ultimate Mirissa in Snorkeling Activities! Swim with wild sea turtles, explore vibrant reefs, and join premium whale watching tours. Local experts, affordable rates starting at $17, and unforgettable memories await in Sri Lanka."
        keywords={[
          'Mirissa in Snorkeling Activities',
          'mirissa snorkeling',
          'mirissa in snorkeling activities',
          'turtle snorkeling mirissa',
          'mirissa snorkeling tour',
          'snorkeling sri lanka',
          'swim with turtles sri lanka',
          'best snorkeling mirissa 2025',
          'night snorkeling mirissa',
          'whale watching mirissa',
          'scuba diving mirissa',
          'mirissa water sports',
          'things to do in mirissa',
          'mirissa beach activities',
          'cheap snorkeling sri lanka',
          'family snorkeling mirissa'
        ]}
        canonical="/"
        schema={homeSchema}
      />
      <Hero />
      
      {/* Highlights Section */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-cream via-cream to-cream/90 relative">
        {/* Decorative Background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-sunset-orange/5 rounded-full blur-3xl" />
          <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-ocean-blue/5 rounded-full blur-3xl" />
        </div>
        
        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8"
          >
            {highlights.map((highlight, index) => {
              const Icon = highlight.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -8, scale: 1.02 }}
                  className="bg-white rounded-2xl p-6 md:p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 group"
                >
                  <motion.div 
                    className={`w-16 h-16 bg-gradient-to-br ${highlight.color} rounded-2xl flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 transition-transform duration-300`}
                    whileHover={{ rotate: 5 }}
                  >
                    <Icon size={32} className="text-white" />
                  </motion.div>
                  <h3 className="font-heading font-bold text-lg md:text-xl text-deep-brown mb-2">
                    {highlight.title}
                  </h3>
                  <p className="text-deep-brown/70 text-sm md:text-base leading-relaxed">
                    {highlight.description}
                  </p>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </section>

      {/* Quick Stats Banner */}
      <section className="py-14 md:py-20 bg-gradient-to-r from-deep-brown via-deep-brown/95 to-deep-brown relative overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div 
            className="absolute top-0 left-1/4 w-64 h-64 bg-sunset-orange/10 rounded-full blur-3xl"
            animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div 
            className="absolute bottom-0 right-1/4 w-48 h-48 bg-ocean-blue/10 rounded-full blur-3xl"
            animate={{ x: [0, -20, 0], y: [0, 20, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
        
        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 text-center">
            {[
              { number: '10+', label: 'Years Experience', icon: '🏆' },
              { number: '5000+', label: 'Happy Tourists', icon: '😊' },
              { number: '100%', label: 'Safety Record', icon: '🛡️' },
              { number: '4.9★', label: 'Average Rating', icon: '⭐' }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="p-4 md:p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-all duration-300"
              >
                <span className="text-2xl md:text-3xl mb-2 block">{stat.icon}</span>
                <motion.div 
                  className="text-3xl md:text-5xl font-black bg-gradient-to-r from-yellow-300 via-yellow-400 to-yellow-300"
                  style={{
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                    fontFamily: "'Bebas Neue', sans-serif",
                    letterSpacing: '0.05em'
                  }}
                >
                  {stat.number}
                </motion.div>
                <p className="text-cream/90 text-sm md:text-base mt-2 font-medium">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <AboutSection />
      <ToursSection />
      <GallerySection />
      <ReviewsSection />
      <WhyChooseUs />
      <Destinations />
      
      {/* CTA Section Before FAQ */}
      <section className="py-24 md:py-36 bg-gradient-to-br from-ocean-blue via-ocean-blue/95 to-ocean-blue-light relative overflow-hidden">
        {/* Animated Decorative elements */}
        <motion.div 
          className="absolute top-0 right-0 w-96 h-96 bg-sunset-orange/15 rounded-full blur-3xl"
          animate={{ scale: [1, 1.2, 1], x: [0, 30, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div 
          className="absolute bottom-0 left-0 w-80 h-80 bg-turtle-green/15 rounded-full blur-3xl"
          animate={{ scale: [1, 1.3, 1], y: [0, -30, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div 
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-turquoise/10 rounded-full blur-3xl"
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        />
        
        {/* Floating elements */}
        <motion.div
          className="absolute top-20 left-20 text-4xl hidden md:block"
          animate={{ y: [0, -20, 0], rotate: [0, 10, 0] }}
          transition={{ duration: 5, repeat: Infinity }}
        >
          🐢
        </motion.div>
        <motion.div
          className="absolute bottom-20 right-20 text-4xl hidden md:block"
          animate={{ y: [0, 15, 0], rotate: [0, -10, 0] }}
          transition={{ duration: 4, repeat: Infinity, delay: 1 }}
        >
          🐬
        </motion.div>

        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center max-w-4xl mx-auto"
          >
            <motion.span
              className="inline-block bg-sunset-orange/20 text-sunset-orange px-5 py-2 rounded-full text-sm font-bold uppercase tracking-wider mb-6"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
            >
              🌊 Limited Spots Available
            </motion.span>
            
            <h2 className="text-4xl md:text-5xl lg:text-7xl font-bold text-cream mb-6 leading-tight" style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: '0.05em' }}>
              Ready for Your <br className="hidden sm:block" />
              <span className="bg-gradient-to-r from-yellow-300 via-yellow-400 to-yellow-300" style={{
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text'
              }}>Underwater Adventure?</span>
            </h2>
            <p className="text-cream/90 text-lg md:text-xl mb-10 max-w-2xl mx-auto">
              Join thousands of happy adventurers. Book your Mirissa in Snorkeling Activities today and create memories that will last a lifetime!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/book">
                <motion.button
                  whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(255, 215, 0, 0.6)' }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full sm:w-auto bg-gradient-to-r from-yellow-500 via-yellow-400 to-yellow-500 text-deep-brown font-black py-5 px-14 rounded-full shadow-2xl border-2 border-yellow-300/50 text-xl"
                  style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: '0.1em' }}
                >
                  BOOK NOW — FROM $17
                </motion.button>
              </Link>
              <Link to="/tours">
                <motion.button
                  whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.2)' }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full sm:w-auto bg-cream/10 backdrop-blur-sm text-cream font-bold py-5 px-14 rounded-full border-2 border-cream/40 hover:border-cream/70 transition-all text-lg"
                >
                  View All Tours
                </motion.button>
              </Link>
            </div>
            
            {/* Trust indicators */}
            <motion.div
              className="mt-12 flex flex-wrap items-center justify-center gap-6 text-cream/70 text-sm"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <span className="flex items-center gap-2">✓ Free Cancellation</span>
              <span className="flex items-center gap-2">✓ Instant Confirmation</span>
              <span className="flex items-center gap-2">✓ Best Price Guarantee</span>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <FAQ />
      <ContactSection />
    </div>
  )
}

export default Home
