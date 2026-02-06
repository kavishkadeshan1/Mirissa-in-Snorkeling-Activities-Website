import { useState, useRef } from 'react'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'

function FAQ() {
  const { t } = useLanguage()
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [openIndex, setOpenIndex] = useState(null)

  const faqs = [
    { question: t('faq.q1'), answer: t('faq.a1') },
    { question: t('faq.q4'), answer: t('faq.a4') },
    { question: t('faq.q5'), answer: t('faq.a5') },
    { question: 'What marine life can I see during Mirissa snorkeling?', answer: 'During your Mirissa snorkeling tours, you can see sea turtles, tropical fish, rays, octopus, seahorses, coral reefs, dolphins, and during whale season (November-April), sperm whales. Our guides know the best Mirissa diving spots for maximum marine encounters.' },
    { question: 'Is Mirissa in Snorkeling Activities suitable for beginners?', answer: 'Yes! Mirissa in Snorkeling Activities welcomes beginners. We offer guided snorkeling tours perfect for first-timers. Unlike scuba diving, snorkeling requires no certification. We provide all equipment and professional instruction at the best Mirissa beach snorkeling location.' },
    { question: 'What makes Mirissa in Snorkeling Activities different?', answer: 'Mirissa in Snorkeling Activities has 10+ years of expertise in diving and snorkeling tours. We focus on marine conservation, use eco-friendly practices, employ certified local guides, and guarantee safety with 100% professional standards. We offer the best snorkeling Mirissa has to offer.' },
  ]

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section 
      ref={ref}
      className="py-20 md:py-32 bg-cream"
    >
      <div className="container mx-auto px-4 md:px-8">
        {/* Section Header */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-deep-brown mb-4">
            {t('faq.title')}
          </h2>
          <div className="w-24 h-1 bg-sunset-orange mx-auto" />
        </motion.div>

        {/* FAQ Accordion */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-3xl mx-auto space-y-4"
        >
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * index }}
              className="bg-white rounded-xl shadow-md overflow-hidden"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex items-center justify-between p-6 text-left hover:bg-cream/50 transition-colors"
              >
                <h3 className="font-heading font-bold text-deep-brown text-lg pr-4">
                  {faq.question}
                </h3>
                <motion.div
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="flex-shrink-0"
                >
                  <ChevronDown size={24} className="text-sunset-orange" />
                </motion.div>
              </button>
              
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-6 text-deep-brown/70 leading-relaxed border-t border-cream">
                      <p className="pt-4">{faq.answer}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default FAQ
