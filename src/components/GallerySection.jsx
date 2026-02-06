import { useState, useRef } from 'react'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import { X, ChevronLeft, ChevronRight, Play } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { useLocation } from 'react-router-dom'

const galleryImages = [
  {
    id: 1,
    src: 'https://images.unsplash.com/photo-1591025207163-942350e47db2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    alt: 'Sea turtle swimming',
    category: 'Turtles',
    type: 'image',
  },
  {
    id: 2,
    src: '/media/coral-1.jpg',
    alt: 'Beautiful coral reef in Mirissa',
    category: 'Coral Reefs',
    type: 'image',
  },
  {
    id: 3,
    src: '/media/coral-2.jpg',
    alt: 'Colorful coral formations underwater',
    category: 'Coral Reefs',
    type: 'image',
  },
  {
    id: 4,
    src: '/media/snorkeling-1.jpg',
    alt: 'Snorkeling adventure in Mirissa',
    category: 'Snorkeling',
    type: 'image',
  },
  {
    id: 5,
    src: '/media/snorkeling-2.jpg',
    alt: 'Snorkelers exploring underwater world',
    category: 'Snorkeling',
    type: 'image',
  },
  {
    id: 6,
    src: 'https://images.unsplash.com/photo-1607153333879-c174d265f1d2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    alt: 'Dolphins playing',
    category: 'Dolphins',
    type: 'image',
  },
  {
    id: 7,
    src: 'https://images.unsplash.com/photo-1544551763-77ef2d0cfc6c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    alt: 'Snorkeling adventure',
    category: 'Underwater',
    type: 'image',
  },
  {
    id: 8,
    src: 'https://images.unsplash.com/photo-1568430462989-44163eb1752f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    alt: 'Dolphins swimming',
    category: 'Dolphins',
    type: 'image',
  },
  {
    id: 9,
    src: 'https://images.unsplash.com/photo-1583212292454-1fe6229603b7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    alt: 'Underwater exploration',
    category: 'Underwater',
    type: 'image',
  },
  {
    id: 10,
    src: 'https://images.unsplash.com/photo-1571752726703-5e7d1f6a986d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    alt: 'Tropical fish',
    category: 'Coral Reefs',
    type: 'image',
  },
  {
    id: 11,
    src: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    alt: 'Crystal clear water',
    category: 'Underwater',
    type: 'image',
  },
  {
    id: 12,
    src: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/30/0c/2f/15/caption.jpg?w=1200&h=-1&s=1',
    alt: 'Snorkeling experience in Mirissa',
    category: 'Snorkeling',
    type: 'image',
  },
]

function GallerySection() {
  const { t } = useLanguage()
  const ref = useRef(null)
  const videoRef = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const isVideoInView = useInView(videoRef, { once: true, margin: '-50px' })
  const [selectedImage, setSelectedImage] = useState(null)
  const [filter, setFilter] = useState('All')
  const location = useLocation()
  const isHomePage = location.pathname === '/'

  const categories = ['All', 'Turtles', 'Coral Reefs', 'Dolphins', 'Snorkeling', 'Underwater', 'Boats']
  
  const filteredImages = filter === 'All' 
    ? galleryImages 
    : galleryImages.filter(img => img.category === filter)

  const openLightbox = (image) => {
    setSelectedImage(image)
    document.body.style.overflow = 'hidden'
  }

  const closeLightbox = () => {
    setSelectedImage(null)
    document.body.style.overflow = 'auto'
  }

  const navigateImage = (direction) => {
    const currentIndex = filteredImages.findIndex(img => img.id === selectedImage.id)
    let newIndex
    
    if (direction === 'next') {
      newIndex = currentIndex === filteredImages.length - 1 ? 0 : currentIndex + 1
    } else {
      newIndex = currentIndex === 0 ? filteredImages.length - 1 : currentIndex - 1
    }
    
    setSelectedImage(filteredImages[newIndex])
  }

  return (
    <section 
      ref={ref}
      className="py-20 md:py-32 bg-cream"
    >
      <div className="container mx-auto px-4 md:px-8">
        {/* Section Header */}
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-deep-brown mb-4">
            {t('gallery.title')}
          </h2>
          <div className="w-24 h-1 bg-sunset-orange mx-auto mb-4" />
          <p className="text-xl text-deep-brown/70">
            {t('gallery.subtitle')}
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div 
          className="flex flex-wrap justify-center gap-2 md:gap-4 mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {categories.map((category, index) => (
            <motion.button
              key={category}
              onClick={() => setFilter(category)}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.3 + index * 0.05 }}
              className={`px-4 py-2 rounded-full font-semibold text-sm transition-all duration-300 ${
                filter === category
                  ? 'bg-sunset-orange text-deep-brown shadow-lg shadow-orange-500/30'
                  : 'bg-deep-brown/10 text-deep-brown hover:bg-deep-brown/20'
              }`}
            >
              {category}
            </motion.button>
          ))}
        </motion.div>

        {/* Gallery Grid */}
        <motion.div 
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
          layout
        >
          <AnimatePresence mode="popLayout">
            {filteredImages.map((image, index) => (
              <motion.div
                key={image.id}
                layout
                initial={{ opacity: 0, scale: 0.8, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8, y: -30 }}
                transition={{ 
                  duration: 0.5, 
                  delay: index * 0.05,
                  ease: [0.25, 0.46, 0.45, 0.94]
                }}
                whileHover={{ 
                  y: -8,
                  transition: { duration: 0.3 }
                }}
                className="relative overflow-hidden rounded-xl cursor-pointer group aspect-square shadow-lg hover:shadow-2xl transition-shadow duration-500"
                onClick={() => openLightbox(image)}
              >
                <motion.img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.15 }}
                  transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-deep-brown/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="absolute bottom-4 left-4 text-cream">
                    <span className="text-sm font-medium bg-sunset-orange/80 px-3 py-1 rounded-full">
                      {image.category}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Video Section - Only on Home Page */}
        {isHomePage && (
          <motion.div
            ref={videoRef}
            className="mt-16 md:mt-24"
            initial={{ opacity: 0, y: 50 }}
            animate={isVideoInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            {/* Video Header */}
            <div className="text-center mb-8">
              <motion.div
                className="inline-flex items-center gap-2 bg-sunset-orange/20 text-sunset-orange px-4 py-2 rounded-full mb-4"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isVideoInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <Play size={18} className="fill-current" />
                <span className="font-semibold text-sm uppercase tracking-wider">Watch Our Adventure</span>
              </motion.div>
              <h3 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-deep-brown mb-3">
                Dive Into the Experience
              </h3>
              <p className="text-lg text-deep-brown/70 max-w-2xl mx-auto">
                Watch our incredible snorkeling adventures in Mirissa and see what awaits you beneath the waves
              </p>
            </div>

            {/* Video Container */}
            <motion.div
              className="relative max-w-5xl mx-auto"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={isVideoInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              {/* Decorative Frame */}
              <div className="absolute -inset-3 md:-inset-4 bg-gradient-to-br from-sunset-orange via-coral-pink to-ocean-blue rounded-2xl md:rounded-3xl opacity-30 blur-sm" />
              <div className="absolute -inset-2 md:-inset-3 bg-gradient-to-tr from-ocean-blue via-turquoise to-sunset-orange rounded-2xl md:rounded-3xl opacity-20" />
              
              {/* Video Wrapper */}
              <div className="relative bg-deep-brown rounded-xl md:rounded-2xl overflow-hidden shadow-2xl">
                {/* Aspect Ratio Container */}
                <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
                  <iframe
                    className="absolute inset-0 w-full h-full"
                    src="https://www.youtube.com/embed/tRRVjBZcZMs?si=Ay4nTp5IcdaqCpV9&autoplay=1&mute=1&loop=1&playlist=tRRVjBZcZMs&controls=1&modestbranding=1&rel=0"
                    title="Mirissa in Snorkeling Activities - Underwater Adventure"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                    loading="lazy"
                  />
                </div>
              </div>

              {/* Floating Decorative Elements */}
              <motion.div
                className="absolute -top-6 -left-6 w-12 h-12 md:w-16 md:h-16 bg-sunset-orange/30 rounded-full blur-xl"
                animate={{ 
                  scale: [1, 1.2, 1],
                  opacity: [0.3, 0.5, 0.3]
                }}
                transition={{ duration: 4, repeat: Infinity }}
              />
              <motion.div
                className="absolute -bottom-6 -right-6 w-16 h-16 md:w-20 md:h-20 bg-ocean-blue/30 rounded-full blur-xl"
                animate={{ 
                  scale: [1, 1.3, 1],
                  opacity: [0.3, 0.6, 0.3]
                }}
                transition={{ duration: 5, repeat: Infinity, delay: 1 }}
              />
              <motion.div
                className="absolute top-1/2 -right-8 w-10 h-10 md:w-14 md:h-14 bg-turquoise/20 rounded-full blur-lg hidden md:block"
                animate={{ 
                  y: [0, -15, 0],
                  opacity: [0.2, 0.4, 0.2]
                }}
                transition={{ duration: 3, repeat: Infinity }}
              />
            </motion.div>

            {/* Video Caption */}
            <motion.p
              className="text-center mt-6 text-deep-brown/60 text-sm md:text-base"
              initial={{ opacity: 0 }}
              animate={isVideoInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.6 }}
            >
              🐢 Experience the magic of Mirissa's underwater world • Sea Turtles • Coral Reefs • Crystal Clear Waters 🌊
            </motion.p>
          </motion.div>
        )}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4"
            onClick={closeLightbox}
          >
            <button
              className="absolute top-4 right-4 text-white p-2 hover:bg-white/10 rounded-full transition-colors"
              onClick={closeLightbox}
            >
              <X size={32} />
            </button>
            
            <button
              className="absolute left-4 top-1/2 -translate-y-1/2 text-white p-2 hover:bg-white/10 rounded-full transition-colors"
              onClick={(e) => {
                e.stopPropagation()
                navigateImage('prev')
              }}
            >
              <ChevronLeft size={40} />
            </button>
            
            <motion.img
              key={selectedImage.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              src={selectedImage.src}
              alt={selectedImage.alt}
              className="max-h-[85vh] max-w-[90vw] object-contain rounded-lg"
              onClick={(e) => e.stopPropagation()}
            />
            
            <button
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white p-2 hover:bg-white/10 rounded-full transition-colors"
              onClick={(e) => {
                e.stopPropagation()
                navigateImage('next')
              }}
            >
              <ChevronRight size={40} />
            </button>

            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white text-center">
              <p className="text-lg font-medium">{selectedImage.alt}</p>
              <p className="text-sm text-white/70">{selectedImage.category}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

export default GallerySection
