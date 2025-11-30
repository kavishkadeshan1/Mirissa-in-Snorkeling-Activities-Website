import { motion } from 'framer-motion'
import { useLanguage } from '../context/LanguageContext'
import ToursSection from '../components/ToursSection'
import FAQ from '../components/FAQ'

function Tours() {
  const { t } = useLanguage()

  return (
    <div>
      {/* Hero Banner */}
      <section 
        className="relative h-[50vh] min-h-[400px] flex items-center justify-center overflow-hidden"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1591025207163-942350e47db2?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-deep-brown/50 via-ocean-blue/40 to-deep-brown/60" />
        <div className="relative z-10 text-center px-4">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="font-heading text-4xl md:text-6xl font-bold text-cream text-shadow-lg mb-4"
          >
            {t('tours.title')}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-cream/90 text-shadow"
          >
            {t('tours.subtitle')}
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

      {/* Tours Content */}
      <ToursSection />
      
      {/* Additional Info */}
      <section className="py-16 md:py-24 bg-cream">
        <div className="container mx-auto px-4 md:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-deep-brown mb-6">
                What's Included in Every Tour
              </h2>
              <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 text-left">
                {[
                  '✓ Professional snorkeling equipment',
                  '✓ Experienced local guide',
                  '✓ Safety briefing & instruction',
                  '✓ Life jackets available',
                  '✓ Fresh drinking water',
                  '✓ Towels & dry bags',
                  '✓ Boat transportation',
                  '✓ First aid kit on board',
                  '✓ Underwater photos available',
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="text-deep-brown/80 text-lg"
                  >
                    {item}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <FAQ />
    </div>
  )
}

export default Tours
