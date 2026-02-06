import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import { Check, Anchor, Shield, Camera, Heart, Users, Droplet, ArrowRight, Sparkles } from 'lucide-react'
import ToursSection from '../components/ToursSection'
import FAQ from '../components/FAQ'
import Seo, { siteMetadata } from '../components/Seo'

function Tours() {
  const { t } = useLanguage()

  const inclusions = [
    { icon: Anchor, text: 'Professional snorkeling equipment', color: 'text-ocean-blue' },
    { icon: Users, text: 'Experienced local guide', color: 'text-turtle-green' },
    { icon: Shield, text: 'Safety briefing & instruction', color: 'text-sunset-orange' },
    { icon: Heart, text: 'Life jackets available', color: 'text-red-500' },
    { icon: Droplet, text: 'Fresh drinking water', color: 'text-cyan-500' },
    { icon: Check, text: 'Towels & dry bags', color: 'text-purple-500' },
    { icon: Anchor, text: 'Boat transportation', color: 'text-deep-brown' },
    { icon: Shield, text: 'First aid kit on board', color: 'text-emerald-500' },
    { icon: Camera, text: 'Underwater photos available', color: 'text-pink-500' },
  ]

  const toursSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    '@id': `${siteMetadata.siteUrl}/tours/#itemlist`,
    url: `${siteMetadata.siteUrl}/tours`,
    name: 'Mirissa Snorkeling & Ocean Tours',
    numberOfItems: 6,
    itemListElement: [
      { position: 1, name: 'Turtle Snorkeling Mirissa', '@type': 'ListItem', url: `${siteMetadata.siteUrl}/tours#turtle-snorkeling` },
      { position: 2, name: 'Night Snorkeling Adventure', '@type': 'ListItem', url: `${siteMetadata.siteUrl}/tours#night-snorkeling` },
      { position: 3, name: 'Whale Snorkeling Experience', '@type': 'ListItem', url: `${siteMetadata.siteUrl}/tours#whale-snorkeling` },
      { position: 4, name: 'Deep Sea Fishing Trip Mirissa', '@type': 'ListItem', url: `${siteMetadata.siteUrl}/tours#deep-sea-fishing` },
      { position: 5, name: 'Reef Fishing Tour Mirissa', '@type': 'ListItem', url: `${siteMetadata.siteUrl}/tours#reef-fishing` },
      { position: 6, name: 'Scuba Diving Mirissa', '@type': 'ListItem', url: `${siteMetadata.siteUrl}/tours#scuba-diving` }
    ]
  }

  return (
    <div>
      <Seo
        title="Mirissa Snorkeling Tours 2025 | Turtle, Night & Whale Tour Packages from $17"
        description="🐢 Compare all Mirissa in Snorkeling Activities tours - turtle snorkeling from $17, night snorkeling $25, whale encounters $350, scuba diving $65. Equipment & guides included. Book online!"
        keywords={[
          'mirissa snorkeling tours',
          'mirissa snorkeling packages',
          'night snorkeling mirissa',
          'mirissa whale snorkeling',
          'mirissa fishing trip',
          'turtle snorkeling price mirissa',
          'scuba diving mirissa price',
          'best snorkeling tour mirissa',
          'mirissa tour packages 2025',
          'cheap snorkeling tours sri lanka',
          'family snorkeling packages mirissa',
          'private snorkeling tours mirissa'
        ]}
        canonical="/tours"
        type="website"
        schema={toursSchema}
      />
      {/* Hero Banner - Enhanced */}
      <section 
        className="relative h-[60vh] min-h-[500px] flex items-center justify-center overflow-hidden"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1591025207163-942350e47db2?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-deep-brown/60 via-ocean-blue/40 to-deep-brown/70" />
        
        {/* Animated bubbles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-3 h-3 bg-white/20 rounded-full"
              style={{ left: `${10 + i * 12}%`, bottom: '10%' }}
              animate={{ y: [0, -150, -300], opacity: [0, 0.7, 0], scale: [0.5, 1, 0.3] }}
              transition={{ duration: 4 + i * 0.5, repeat: Infinity, delay: i * 0.4 }}
            />
          ))}
        </div>
        
        <div className="relative z-10 text-center px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-5 py-2 rounded-full mb-6"
          >
            <Sparkles size={18} className="text-yellow-300" />
            <span className="text-cream font-medium">Unforgettable Adventures Await</span>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-bold text-cream mb-4"
            style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: '0.05em', textShadow: '0 0 30px rgba(0,0,0,0.5)' }}
          >
            {t('tours.title')}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl text-cream/90 max-w-2xl mx-auto mb-8"
            style={{ textShadow: '0 0 20px rgba(0,0,0,0.5)' }}
          >
            {t('tours.subtitle')}
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <Link to="/book">
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(255,154,50,0.5)' }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center gap-3 bg-gradient-to-r from-sunset-orange to-orange-500 text-deep-brown font-bold py-4 px-10 rounded-full shadow-2xl text-lg"
              >
                <span>Book Your Adventure</span>
                <ArrowRight size={20} />
              </motion.button>
            </Link>
          </motion.div>
        </div>
        
        {/* Wave Divider */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 320" className="w-full h-24 md:h-32" preserveAspectRatio="none">
            <path 
              fill="#F4E8D5" 
              fillOpacity="1" 
              d="M0,224L48,213.3C96,203,192,181,288,181.3C384,181,480,203,576,224C672,245,768,267,864,261.3C960,256,1056,224,1152,213.3C1248,203,1344,213,1392,218.7L1440,224L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
            />
          </svg>
        </div>
      </section>

      {/* Tours Content */}
      <ToursSection />
      
      {/* What's Included - Enhanced */}
      <section className="py-20 md:py-28 bg-cream relative overflow-hidden">
        {/* Background decorations */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-ocean-blue/5 rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-sunset-orange/5 rounded-full translate-y-1/2 -translate-x-1/2" />
        
        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <div className="max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-14"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                className="inline-flex items-center gap-2 bg-turtle-green/10 text-turtle-green px-4 py-2 rounded-full mb-4"
              >
                <Check size={18} />
                <span className="font-medium text-sm uppercase tracking-wider">All Inclusive</span>
              </motion.div>
              <h2 className="font-heading text-4xl md:text-5xl font-bold text-deep-brown mb-4">
                What's Included in Every Tour
              </h2>
              <p className="text-deep-brown/70 text-lg max-w-2xl mx-auto">
                We provide everything you need for a safe and unforgettable experience
              </p>
            </motion.div>
            
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5">
              {inclusions.map((item, index) => {
                const Icon = item.icon
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.08 }}
                    viewport={{ once: true }}
                    whileHover={{ y: -5, scale: 1.02 }}
                    className="flex items-center gap-4 bg-white p-5 rounded-2xl shadow-md hover:shadow-xl transition-all border border-gray-50"
                  >
                    <div className={`w-12 h-12 rounded-xl bg-gray-50 flex items-center justify-center ${item.color}`}>
                      <Icon size={24} />
                    </div>
                    <span className="text-deep-brown font-medium">{item.text}</span>
                  </motion.div>
                )
              })}
            </div>
            
            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mt-12"
            >
              <Link to="/book">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex items-center gap-2 bg-deep-brown text-cream font-bold py-4 px-10 rounded-full shadow-xl hover:shadow-2xl transition-all"
                >
                  <span>Start Your Adventure</span>
                  <ArrowRight size={20} />
                </motion.button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      <FAQ />
    </div>
  )
}

export default Tours
