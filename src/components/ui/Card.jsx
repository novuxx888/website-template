import { motion } from 'framer-motion'

const Card = ({ 
  children, 
  className = '', 
  hover = true,
  delay = 0,
  ...props 
}) => {
  return (
    <motion.div
      className={`
        relative rounded-2xl p-8 
        glass-strong
        ${hover ? 'card-glow cursor-pointer' : ''}
        ${className}
      `}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ 
        duration: 0.6, 
        delay,
        ease: [0.4, 0, 0.2, 1]
      }}
      whileHover={hover ? { 
        scale: 1.02,
        transition: { duration: 0.3 }
      } : undefined}
    >
      {/* Gradient border on hover */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary-violet/20 to-primary-cyan/20 opacity-0 hover:opacity-100 transition-opacity duration-500 -z-10 blur-xl" />
      
      {children}
    </motion.div>
  )
}

export default Card
