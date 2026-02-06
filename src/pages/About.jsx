import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import { Heart, Award, Users, Leaf, MapPin, Clock, Star, ArrowRight, Sparkles, Shield } from 'lucide-react'
import WhyChooseUs from '../components/WhyChooseUs'
import Seo, { siteMetadata } from '../components/Seo'

function About() {
  const { t } = useLanguage()

  const stats = [
    { number: '10+', label: 'Years Experience', icon: Clock },
    { number: '5000+', label: 'Happy Tourists', icon: Users },
    { number: '100%', label: 'Safety Record', icon: Shield },
    { number: '4.9', label: 'Star Rating', icon: Star },
  ]

  const values = [
    { 
      icon: Heart, 
      title: 'Passion for the Ocean', 
      desc: 'Our love for marine life drives everything we do',
      color: 'from-red-500 to-pink-500'
    },
    { 
      icon: Leaf, 
      title: 'Eco-Conscious', 
      desc: 'Protecting the ocean for future generations',
      color: 'from-turtle-green to-emerald-500'
    },
    { 
      icon: Award, 
      title: 'Excellence', 
      desc: 'Committed to the highest standards of service',
      color: 'from-sunset-orange to-orange-500'
    },
    { 
      icon: Users, 
      title: 'Community', 
      desc: 'Supporting local fishermen and their families',
      color: 'from-ocean-blue to-blue-500'
    },
  ]

  const aboutSchema = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    '@id': `${siteMetadata.siteUrl}/about/#about`,
    url: `${siteMetadata.siteUrl}/about`,
    name: 'About Mirissa in Snorkeling Activities',
    description: 'Discover the story of Mirissa in Snorkeling Activities - Sri Lanka guides with 10+ years running eco-friendly turtle snorkeling and diving tours in Mirissa.',
    primaryImageOfPage: siteMetadata.defaultImage,
    inLanguage: 'en',
    publisher: {
      '@type': 'Organization',
      name: siteMetadata.brand,
      url: siteMetadata.siteUrl,
      logo: `${siteMetadata.siteUrl}/turtle-favicon.svg`
    }
  }

  return (
    <div>
      <Seo
        title="About Mirissa Snorkeling Experience | 10+ Years Local Expert Guides Sri Lanka"
        description="Meet the Mirissa Snorkeling Experience team - local fishermen turned master guides with 10+ years experience. 5000+ happy tourists, 100% safety record. Eco-friendly turtle, whale & dive tours."
        keywords={[
          'about mirissa snorkeling experience',
          'mirissa snorkeling guides',
          'mirissa turtle experts',
          'local snorkeling guides sri lanka',
          'mirissa tour guides',
          'experienced snorkeling instructors',
          'eco friendly snorkeling sri lanka',
          'mirissa local tours',
          'best snorkeling guides mirissa'
        ]}
        canonical="/about"
        type="article"
        schema={aboutSchema}
      />
      {/* Hero Banner - Enhanced */}
      <section 
        className="relative h-[60vh] min-h-[500px] flex items-center justify-center overflow-hidden"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1703936000794-e7b89e8f28c5?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D=80')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-deep-brown/60 via-ocean-blue/40 to-deep-brown/70" />
        
        <div className="relative z-10 text-center px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-5 py-2 rounded-full mb-6"
          >
            <Sparkles size={18} className="text-yellow-300" />
            <span className="text-cream font-medium">Since 2014</span>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-bold text-cream mb-4"
            style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: '0.05em', textShadow: '0 0 30px rgba(0,0,0,0.5)' }}
          >
            {t('about.title')}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl text-cream/90 max-w-2xl mx-auto"
            style={{ textShadow: '0 0 20px rgba(0,0,0,0.5)' }}
          >
            {t('about.subtitle')}
          </motion.p>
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

      {/* Stats Bar */}
      <section className="py-10 bg-gradient-to-r from-deep-brown via-deep-brown/95 to-deep-brown relative -mt-1">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => {
              const Icon = stat.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center"
                >
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <Icon size={24} className="text-sunset-orange" />
                    <span className="text-3xl md:text-4xl font-black text-sunset-orange" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
                      {stat.number}
                    </span>
                  </div>
                  <p className="text-cream/80 text-sm">{stat.label}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* About Content - Enhanced */}
      <section className="py-20 md:py-28 bg-cream relative overflow-hidden">
        <div className="absolute top-20 right-0 w-96 h-96 bg-ocean-blue/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-0 w-80 h-80 bg-sunset-orange/5 rounded-full blur-3xl" />
        
        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              {/* Image */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="rounded-3xl overflow-hidden shadow-2xl">
                  <img
                    src="https://images.unsplash.com/photo-1664922114319-4700c0ef74b1?q=80&w=1074&auto=format&fit=crop"
                    alt="Mirissa Snorkeling Experience Team"
                    className="w-full h-[500px] object-cover"
                  />
                </div>
                {/* Floating badge */}
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ delay: 0.5, type: "spring" }}
                  className="absolute -bottom-6 -right-6 bg-white rounded-2xl p-6 shadow-xl"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-14 h-14 bg-gradient-to-br from-sunset-orange to-orange-500 rounded-xl flex items-center justify-center">
                      <MapPin size={28} className="text-white" />
                    </div>
                    <div>
                      <p className="text-deep-brown/60 text-sm">Located in</p>
                      <p className="font-bold text-deep-brown">Mirissa Beach</p>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
              
              {/* Content */}
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="space-y-6"
              >
                <h2 className="font-heading text-4xl md:text-5xl font-bold text-deep-brown">
                  Our Story
                </h2>
                <div className="w-20 h-1.5 bg-gradient-to-r from-sunset-orange to-orange-500 rounded-full" />
                <p className="text-lg text-deep-brown/80 leading-relaxed">
                  {t('about.description')}
                </p>
                <p className="text-lg text-deep-brown/80 leading-relaxed">
                  Founded by local fishermen who grew up in the waters of Mirissa, our team 
                  has an intimate knowledge of the best snorkeling spots and marine life habitats. 
                  For over a decade, we've been sharing our love for the ocean with visitors from 
                  around the world.
                </p>
                <p className="text-lg text-deep-brown/80 leading-relaxed">
                  {t('about.mission')}
                </p>
                
                <Link to="/book">
                  <motion.button
                    whileHover={{ scale: 1.02, x: 5 }}
                    whileTap={{ scale: 0.98 }}
                    className="group inline-flex items-center gap-3 bg-gradient-to-r from-sunset-orange to-orange-500 text-deep-brown font-bold py-4 px-8 rounded-full shadow-xl hover:shadow-2xl transition-all mt-4"
                  >
                    <span>Join Our Adventure</span>
                    <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                  </motion.button>
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 md:py-28 bg-gradient-to-b from-ocean-blue to-ocean-blue-light relative overflow-hidden">
        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-cream mb-4">
              Our Values
            </h2>
            <div className="w-20 h-1.5 bg-sunset-orange rounded-full mx-auto mb-4" />
            <p className="text-cream/80 text-lg max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </motion.div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {values.map((value, index) => {
              const Icon = value.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -10 }}
                  className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center border border-white/20 hover:bg-white/20 transition-all"
                >
                  <div className={`w-16 h-16 bg-gradient-to-br ${value.color} rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg`}>
                    <Icon size={32} className="text-white" />
                  </div>
                  <h3 className="font-bold text-cream text-lg mb-2">{value.title}</h3>
                  <p className="text-cream/70 text-sm">{value.desc}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
        
        {/* Wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" className="w-full h-20" preserveAspectRatio="none">
            <path fill="#F4E8D5" d="M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,48C672,43,768,53,864,64C960,75,1056,85,1152,80C1248,75,1344,53,1392,42.7L1440,32L1440,120L0,120Z" />
          </svg>
        </div>
      </section>

      <WhyChooseUs />
    </div>
  )
}

export default About
