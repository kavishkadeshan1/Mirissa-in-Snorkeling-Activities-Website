import { useState, useEffect, useRef } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'

const reviews = [
  {
    id: 1,
    name: 'Sarah Johnson',
    country: 'United States',
    avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
    rating: 5,
    text: 'An absolutely incredible experience! Swimming with sea turtles was a dream come true. The guides were professional and made us feel safe the entire time. Highly recommend!',
    date: 'October 2024',
  },
  {
    id: 2,
    name: 'Marcus Schmidt',
    country: 'Germany',
    avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
    rating: 5,
    text: 'Beste Schnorchel-Erfahrung meines Lebens! Das kristallklare Wasser und die freundlichen Guides machten diesen Ausflug unvergesslich. Muss man unbedingt machen!',
    date: 'September 2024',
  },
  {
    id: 3,
    name: 'Marie Dubois',
    country: 'France',
    avatar: 'https://randomuser.me/api/portraits/women/68.jpg',
    rating: 5,
    text: 'Une expérience magique! Les récifs coralliens sont magnifiques et les tortues sont si gracieuses. L\'équipe est très professionnelle. Je reviendrai certainement!',
    date: 'November 2024',
  },
  {
    id: 4,
    name: 'Alexei Petrov',
    country: 'Russia',
    avatar: 'https://randomuser.me/api/portraits/men/76.jpg',
    rating: 5,
    text: 'Потрясающий опыт! Плавание с черепахами было незабываемым. Гиды очень дружелюбные и знающие. Обязательно вернусь снова!',
    date: 'August 2024',
  },
  {
    id: 5,
    name: 'Emily Chen',
    country: 'Australia',
    avatar: 'https://randomuser.me/api/portraits/women/90.jpg',
    rating: 5,
    text: 'Perfect for our family holiday! Our kids loved every moment. The team made sure everyone felt comfortable in the water. The underwater world here is simply stunning!',
    date: 'October 2024',
  },
  {
    id: 6,
    name: 'James Wilson',
    country: 'United Kingdom',
    avatar: 'https://randomuser.me/api/portraits/men/52.jpg',
    rating: 4,
    text: 'Brilliant snorkeling tour! The coral reefs were colorful and we spotted so many fish species. Great value for money and very well organized. Would definitely recommend!',
    date: 'November 2024',
  },
]

function ReviewsSection() {
  const { t } = useLanguage()
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)

  useEffect(() => {
    if (!isAutoPlaying) return
    
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % reviews.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [isAutoPlaying])

  const goToSlide = (index) => {
    setCurrentIndex(index)
    setIsAutoPlaying(false)
    setTimeout(() => setIsAutoPlaying(true), 10000)
  }

  const goToPrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? reviews.length - 1 : prev - 1))
    setIsAutoPlaying(false)
    setTimeout(() => setIsAutoPlaying(true), 10000)
  }

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % reviews.length)
    setIsAutoPlaying(false)
    setTimeout(() => setIsAutoPlaying(true), 10000)
  }

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        size={20}
        className={i < rating ? 'text-sunset-orange fill-sunset-orange' : 'text-gray-300'}
      />
    ))
  }

  return (
    <section 
      ref={ref}
      className="py-20 md:py-32 bg-gradient-to-b from-deep-brown to-deep-brown/95 relative overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23F4E8D5' fill-opacity='1'%3E%3Cpath d='M20 0L40 20L20 40L0 20z'/%3E%3C/g%3E%3C/svg%3E")`,
          backgroundSize: '40px 40px',
        }} />
      </div>

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        {/* Section Header */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          {/* Trust Badge */}
          <motion.div
            className="flex flex-wrap items-center justify-center gap-4 mb-6"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center gap-2 bg-cream/10 backdrop-blur-sm px-4 py-2 rounded-full">
              <img src="https://www.google.com/favicon.ico" alt="Google" className="w-4 h-4" />
              <span className="text-cream text-sm font-medium">4.9 ★ on Google</span>
            </div>
            <a 
              href="https://www.tripadvisor.com/Attraction_Review-g1407334-d34047407-Reviews-Mirissa_Snorkeling_Experience-Mirissa_Southern_Province.html" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-cream/10 backdrop-blur-sm px-4 py-2 rounded-full hover:bg-cream/20 transition-colors"
            >
              <img src="https://static.tacdn.com/img2/brand_refresh/Tripadvisor_logoset_solid_green.svg" alt="TripAdvisor" className="w-4 h-4" />
              <span className="text-cream text-sm font-medium">Rated on TripAdvisor</span>
            </a>
            <div className="flex items-center gap-2 bg-cream/10 backdrop-blur-sm px-4 py-2 rounded-full">
              <span className="text-cream text-sm font-medium">5000+ Happy Tourists</span>
            </div>
          </motion.div>
          
          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-cream mb-4 text-shadow">
            {t('reviews.title')}
          </h2>
          <div className="w-24 h-1 bg-sunset-orange mx-auto mb-4" />
          <p className="text-xl text-cream/80">
            {t('reviews.subtitle')}
          </p>
        </motion.div>

        {/* Reviews Slider */}
        <div className="relative max-w-4xl mx-auto">
          {/* Navigation Buttons */}
          <button
            onClick={goToPrev}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-12 z-10 w-12 h-12 bg-sunset-orange text-deep-brown rounded-full flex items-center justify-center shadow-lg hover:bg-opacity-90 transition-colors"
          >
            <ChevronLeft size={24} />
          </button>
          
          <button
            onClick={goToNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-12 z-10 w-12 h-12 bg-sunset-orange text-deep-brown rounded-full flex items-center justify-center shadow-lg hover:bg-opacity-90 transition-colors"
          >
            <ChevronRight size={24} />
          </button>

          {/* Review Card */}
          <div className="overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.5 }}
                className="bg-cream rounded-2xl p-8 md:p-12 shadow-card text-center"
              >
                {/* Quote Icon */}
                <div className="w-16 h-16 bg-sunset-orange/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Quote size={32} className="text-sunset-orange" />
                </div>

                {/* Review Text */}
                <p className="text-deep-brown/80 text-lg md:text-xl leading-relaxed mb-8 italic">
                  "{reviews[currentIndex].text}"
                </p>

                {/* Rating */}
                <div className="flex justify-center space-x-1 mb-6">
                  {renderStars(reviews[currentIndex].rating)}
                </div>

                {/* Reviewer Info */}
                <div className="flex items-center justify-center space-x-4">
                  <img
                    src={reviews[currentIndex].avatar}
                    alt={reviews[currentIndex].name}
                    className="w-16 h-16 rounded-full border-3 border-sunset-orange object-cover"
                  />
                  <div className="text-left">
                    <h4 className="font-bold text-deep-brown text-lg">
                      {reviews[currentIndex].name}
                    </h4>
                    <p className="text-deep-brown/60 text-sm">
                      {reviews[currentIndex].country} • {reviews[currentIndex].date}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Dots Navigation */}
          <div className="flex justify-center space-x-2 mt-8">
            {reviews.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentIndex 
                    ? 'bg-sunset-orange w-8' 
                    : 'bg-cream/50 hover:bg-cream/80'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default ReviewsSection
