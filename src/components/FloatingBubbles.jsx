import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

function FloatingBubbles() {
  const [bubbles, setBubbles] = useState([])

  useEffect(() => {
    // Generate initial bubbles with more variety
    const initialBubbles = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      size: Math.random() * 25 + 8,
      left: Math.random() * 100,
      delay: Math.random() * 8,
      duration: Math.random() * 6 + 5,
      wobble: Math.random() * 30 - 15, // Random wobble amount
      opacity: Math.random() * 0.3 + 0.1,
    }))
    setBubbles(initialBubbles)
  }, [])

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {bubbles.map((bubble) => (
        <motion.div
          key={bubble.id}
          className="absolute rounded-full"
          style={{
            width: `${bubble.size}px`,
            height: `${bubble.size}px`,
            left: `${bubble.left}%`,
            bottom: '-50px',
            background: `radial-gradient(circle at 30% 30%, rgba(255,255,255,${bubble.opacity + 0.2}), rgba(255,255,255,${bubble.opacity}))`,
            boxShadow: `inset 0 0 ${bubble.size / 3}px rgba(255,255,255,0.3), 0 0 ${bubble.size / 2}px rgba(255,255,255,0.1)`,
          }}
          animate={{
            y: [0, -window.innerHeight - 100],
            x: [0, bubble.wobble, -bubble.wobble, bubble.wobble / 2, 0],
            scale: [0.3, 1, 1, 0.8, 0.3],
            opacity: [0, bubble.opacity + 0.3, bubble.opacity + 0.2, bubble.opacity, 0],
          }}
          transition={{
            duration: bubble.duration,
            delay: bubble.delay,
            repeat: Infinity,
            ease: 'easeOut',
            times: [0, 0.1, 0.5, 0.9, 1],
          }}
        />
      ))}
      
      {/* Additional sparkle particles */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={`sparkle-${i}`}
          className="absolute w-1 h-1 bg-white rounded-full"
          style={{
            left: `${10 + i * 12}%`,
            bottom: '5%',
          }}
          animate={{
            y: [0, -300, -600],
            opacity: [0, 1, 0],
            scale: [0, 1.5, 0],
          }}
          transition={{
            duration: 3 + i * 0.5,
            delay: i * 1.2,
            repeat: Infinity,
            ease: 'easeOut',
          }}
        />
      ))}
    </div>
  )
}

export default FloatingBubbles
