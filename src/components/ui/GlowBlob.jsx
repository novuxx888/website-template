import { motion } from 'framer-motion'

const GlowBlob = ({ 
  className = '', 
  color = 'violet',
  size = 400,
  duration = 20,
  delay = 0
}) => {
  const colors = {
    violet: 'from-primary-violet/30 to-primary-violet/10',
    blue: 'from-primary-blue/30 to-primary-blue/10',
    cyan: 'from-primary-cyan/30 to-primary-cyan/10',
    pink: 'from-secondary-pink/30 to-secondary-pink/10',
    orange: 'from-secondary-orange/30 to-secondary-orange/10',
    mixed: 'from-primary-violet/20 via-primary-blue/20 to-primary-cyan/20',
  }

  return (
    <motion.div
      className={`absolute rounded-full blur-3xl ${className}`}
      style={{
        width: size,
        height: size,
        background: `radial-gradient(circle, var(--tw-gradient-stops))`,
      }}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ 
        opacity: [0.3, 0.6, 0.3],
        scale: [1, 1.1, 1],
        x: [0, 30, 0, -20, 0],
        y: [0, -30, 0, 20, 0],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    >
      <div className={`w-full h-full rounded-full bg-gradient-to-br ${colors[color]} opacity-80`} />
    </motion.div>
  )
}

export default GlowBlob
