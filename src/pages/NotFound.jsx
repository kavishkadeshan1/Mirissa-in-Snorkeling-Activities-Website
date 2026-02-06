import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Home, ArrowLeft } from 'lucide-react'
import Seo from '../components/Seo'

function NotFound() {
  return (
    <>
      <Seo
        title="Page Not Found | Mirissa in Snorkeling Activities"
        description="We could not find the Mirissa snorkeling page you were looking for. Return to the home page to explore turtle snorkeling and whale tours."
        canonical="/404"
        noIndex
      />
      <div className="min-h-screen bg-cream flex items-center justify-center px-4">
        <div className="text-center max-w-lg">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          {/* 404 Number */}
          <h1 className="font-heading text-8xl md:text-9xl font-bold bg-gradient-to-r from-sunset-orange via-ocean-blue to-turtle-green"
              style={{
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text'
              }}>
            404
          </h1>
          
          {/* Turtle Icon */}
          <div className="my-8">
            <img 
              src="/turtle-favicon.svg" 
              alt="Lost turtle" 
              className="w-24 h-24 mx-auto opacity-60 animate-float"
            />
          </div>

          <h2 className="font-heading text-2xl md:text-3xl font-bold text-deep-brown mb-4">
            Oops! Page Not Found
          </h2>
          
          <p className="text-deep-brown/70 mb-8">
            Looks like this page swam away! The page you are looking for does not exist or has been moved.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full sm:w-auto bg-sunset-orange text-deep-brown font-bold py-3 px-8 rounded-full shadow-button hover:shadow-lg transition-all flex items-center justify-center gap-2"
              >
                <Home size={20} />
                Back to Home
              </motion.button>
            </Link>
            <button
              onClick={() => window.history.back()}
              className="w-full sm:w-auto text-deep-brown font-bold py-3 px-8 rounded-full border-2 border-deep-brown/30 hover:bg-deep-brown/10 transition-all flex items-center justify-center gap-2"
            >
              <ArrowLeft size={20} />
              Go Back
            </button>
          </div>
        </motion.div>
        </div>
      </div>
    </>
  )
}

export default NotFound
