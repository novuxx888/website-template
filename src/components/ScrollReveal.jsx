import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const ScrollReveal = ({ 
  children, 
  direction = 'up',
  delay = 0,
  duration = 0.6,
  once = true,
  distance = 40,
  className = ''
}) => {
  const ref = useRef(null)
  const isInView = useInView(ref, { 
    once, 
    margin: `-50px`,
    amount: 0.2
  })

  const directions = {
    up: { y: distance },
    down: { y: -distance },
    left: { x: distance },
    right: { x: -distance },
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ 
        opacity: 0,
        ...directions[direction]
      }}
      animate={isInView ? { 
        opacity: 1,
        x: 0,
        y: 0
      } : {}}
      transition={{ 
        duration, 
        delay,
        ease: [0.4, 0, 0.2, 1]
      }}
    >
      {children}
    </motion.div>
  )
}

export default ScrollReveal
