import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import { Camera, Play, Sparkles, Images, Video, ArrowRight, Heart, Eye } from 'lucide-react'
import GallerySection from '../components/GallerySection'
import Seo, { siteMetadata } from '../components/Seo'

function Gallery() {
  const { t } = useLanguage()

  const highlights = [
    { icon: Images, number: '500+', label: 'Photos Captured' },
    { icon: Heart, number: '10K+', label: 'Happy Memories' },
    { icon: Eye, number: '50K+', label: 'Gallery Views' },
  ]

  const gallerySchema = [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      '@id': `${siteMetadata.siteUrl}/gallery/#collection`,
      url: `${siteMetadata.siteUrl}/gallery`,
      name: 'Mirissa Snorkeling Photo & Video Gallery',
      description: 'Unedited snorkeling photos and videos from Mirissa in Snorkeling Activities including turtle encounters, reef dives and whale trips.',
      about: {
        '@type': 'TouristDestination',
        name: 'Mirissa Sri Lanka'
      }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'VideoObject',
      name: 'Mirissa in Snorkeling Activities Highlights',
      description: 'See turtles, whales and colorful reefs filmed during Mirissa snorkeling tours.',
      thumbnailUrl: siteMetadata.defaultImage,
      uploadDate: '2024-01-01',
      contentUrl: `${siteMetadata.siteUrl}/media/snorkeling-video.mp4`,
      embedUrl: `${siteMetadata.siteUrl}/media/snorkeling-video.mp4`,
      publisher: {
        '@type': 'Organization',
        name: siteMetadata.brand
      }
    }
  ]

  return (
    <div>
      <Seo
        title="Mirissa Snorkeling Photo & Video Gallery | Turtle & Whale Tour Pictures"
        description="🐢 Explore 500+ stunning underwater photos & videos from Mirissa in Snorkeling Activities. Sea turtles, coral reefs, whale encounters & guest memories. See before you book!"
        keywords={[
          'mirissa snorkeling photos',
          'mirissa snorkeling gallery',
          'mirissa turtle photos',
          'mirissa underwater video',
          'mirissa snorkeling pictures',
          'sea turtle photos sri lanka',
          'whale watching photos mirissa',
          'underwater photography mirissa',
          'mirissa coral reef pictures',
          'snorkeling experience gallery'
        ]}
        canonical="/gallery"
        schema={gallerySchema}
      />
      {/* Hero Banner - Enhanced */}
      <section 
        className="relative h-[60vh] min-h-[500px] flex items-center justify-center overflow-hidden"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1546026423-cc4642628d2b?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-deep-brown/60 via-ocean-blue/40 to-deep-brown/70" />
        
        {/* Animated floating elements */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-3 h-3 rounded-full bg-white/20"
            initial={{ opacity: 0 }}
            animate={{
              opacity: [0.2, 0.5, 0.2],
              y: [0, -30, 0],
              x: [0, Math.random() * 20 - 10, 0],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: i * 0.5,
            }}
            style={{
              left: `${10 + i * 15}%`,
              top: `${30 + Math.random() * 40}%`,
            }}
          />
        ))}
        
        <div className="relative z-10 text-center px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-5 py-2 rounded-full mb-6"
          >
            <Camera size={18} className="text-sunset-orange" />
            <span className="text-cream font-medium">Underwater Moments</span>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-bold text-cream mb-4"
            style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: '0.05em', textShadow: '0 0 30px rgba(0,0,0,0.5)' }}
          >
            {t('gallery.title')}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl text-cream/90 max-w-2xl mx-auto mb-8"
            style={{ textShadow: '0 0 20px rgba(0,0,0,0.5)' }}
          >
            {t('gallery.subtitle')}
          </motion.p>
          
          {/* Highlight Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-wrap justify-center gap-6"
          >
            {highlights.map((item, index) => {
              const Icon = item.icon
              return (
                <div 
                  key={index}
                  className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full"
                >
                  <Icon size={18} className="text-sunset-orange" />
                  <span className="font-bold text-cream">{item.number}</span>
                  <span className="text-cream/70 text-sm">{item.label}</span>
                </div>
              )
            })}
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

      <GallerySection />
      
      {/* Video Section - Enhanced */}
      <section className="py-20 md:py-28 bg-gradient-to-b from-deep-brown via-deep-brown to-deep-brown/95 relative overflow-hidden">
        {/* Background decorations */}
        <div className="absolute top-20 right-0 w-96 h-96 bg-ocean-blue/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-0 w-80 h-80 bg-sunset-orange/10 rounded-full blur-3xl" />
        
        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <div className="inline-flex items-center gap-2 bg-sunset-orange/20 px-4 py-2 rounded-full mb-6">
              <Video size={18} className="text-sunset-orange" />
              <span className="text-sunset-orange font-medium">Featured Video</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-cream mb-4" style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: '0.03em' }}>
              Watch Our Adventures
            </h2>
            <div className="w-20 h-1.5 bg-sunset-orange rounded-full mx-auto mb-4" />
            <p className="text-cream/80 text-lg max-w-2xl mx-auto">
              See what awaits you beneath the waves of Mirissa
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative max-w-5xl mx-auto"
          >
            {/* Video Container with glow effect */}
            <div className="relative rounded-3xl overflow-hidden shadow-2xl ring-1 ring-white/10">
              {/* Glow effect */}
              <div className="absolute -inset-1 bg-gradient-to-r from-sunset-orange/30 via-ocean-blue/30 to-sunset-orange/30 rounded-3xl blur-xl opacity-50" />
              
              <div className="relative rounded-3xl overflow-hidden">
                <video
                  autoPlay
                  loop
                  muted
                  playsInline
                  controls
                  className="w-full h-full object-cover"
                  onMouseEnter={(e) => { e.target.muted = false }}
                  onMouseLeave={(e) => { e.target.muted = true }}
                >
                  <source src="/media/snorkeling-video.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
                
                {/* Video badge */}
                <div className="absolute top-4 left-4 bg-gradient-to-r from-sunset-orange to-orange-500 text-deep-brown font-bold px-5 py-2.5 rounded-full flex items-center gap-2 shadow-lg">
                  <Play size={18} fill="currentColor" />
                  <span>Snorkeling Experience</span>
                </div>
              </div>
            </div>
            
            {/* Floating info cards */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
              viewport={{ once: true }}
              className="absolute -left-4 md:-left-8 top-1/3 bg-white rounded-2xl p-4 shadow-xl hidden lg:block"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-ocean-blue/10 rounded-xl flex items-center justify-center">
                  <Sparkles size={24} className="text-ocean-blue" />
                </div>
                <div>
                  <p className="text-deep-brown/60 text-sm">Experience</p>
                  <p className="font-bold text-deep-brown">HD Quality</p>
                </div>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 }}
              viewport={{ once: true }}
              className="absolute -right-4 md:-right-8 bottom-1/3 bg-white rounded-2xl p-4 shadow-xl hidden lg:block"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-sunset-orange/10 rounded-xl flex items-center justify-center">
                  <Heart size={24} className="text-sunset-orange" />
                </div>
                <div>
                  <p className="text-deep-brown/60 text-sm">Loved by</p>
                  <p className="font-bold text-deep-brown">5000+ Tourists</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
          
          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link to="/book">
              <motion.button
                whileHover={{ scale: 1.02, x: 5 }}
                whileTap={{ scale: 0.98 }}
                className="group inline-flex items-center gap-3 bg-gradient-to-r from-sunset-orange to-orange-500 text-deep-brown font-bold py-4 px-8 rounded-full shadow-xl hover:shadow-2xl transition-all"
              >
                <span>Create Your Memories</span>
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Gallery
