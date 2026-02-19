import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'

const LoadingScreen = ({ onComplete }) => {
  const [progress, setProgress] = useState(0)
  const [isComplete, setIsComplete] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval)
          setTimeout(() => {
            setIsComplete(true)
            setTimeout(onComplete, 800)
          }, 400)
          return 100
        }
        return prev + Math.random() * 15 + 5
      })
    }, 100)

    return () => clearInterval(interval)
  }, [onComplete])

  return (
    <AnimatePresence>
      {!isComplete && (
        <motion.div
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-background"
          initial={{ opacity: 1 }}
          exit={{ 
            opacity: 0,
            transition: { duration: 0.8, ease: [0.4, 0, 0.2, 1] }
          }}
        >
          {/* Animated background blobs */}
          <div className="absolute inset-0 overflow-hidden">
            <motion.div
              className="absolute w-96 h-96 rounded-full bg-gradient-to-br from-primary-violet/30 to-primary-blue/30 blur-3xl"
              animate={{
                x: [0, 100, 0],
                y: [0, -50, 0],
              }}
              transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
              style={{ top: '10%', left: '20%' }}
            />
            <motion.div
              className="absolute w-96 h-96 rounded-full bg-gradient-to-br from-primary-cyan/30 to-secondary-pink/30 blur-3xl"
              animate={{
                x: [0, -100, 0],
                y: [0, 50, 0],
              }}
              transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
              style={{ bottom: '10%', right: '20%' }}
            />
          </div>

          {/* Logo */}
          <motion.div
            className="relative z-10 mb-12"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-primary-violet via-primary-blue to-primary-cyan p-1">
              <div className="w-full h-full rounded-3xl bg-background flex items-center justify-center">
                <svg 
                  width="48" 
                  height="48" 
                  viewBox="0 0 48 48" 
                  fill="none"
                  className="text-white"
                >
                  <path 
                    d="M24 4L44 14V34L24 44L4 34V14L24 4Z" 
                    stroke="currentColor" 
                    strokeWidth="2"
                    fill="none"
                  />
                  <path 
                    d="M24 14L34 19V29L24 34L14 29V19L24 14Z" 
                    fill="currentColor"
                    opacity="0.5"
                  />
                  <circle cx="24" cy="24" r="4" fill="currentColor" />
                </svg>
              </div>
            </div>
          </motion.div>

          {/* Text */}
          <motion.p
            className="relative z-10 text-2xl font-bold gradient-text mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            Nexus AI
          </motion.p>

          {/* Progress bar */}
          <div className="relative z-10 w-64 h-1 bg-white/10 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-primary-violet via-primary-blue to-primary-cyan rounded-full"
              style={{ width: `${Math.min(progress, 100)}%` }}
            />
          </div>

          {/* Percentage */}
          <motion.p
            className="relative z-10 text-sm text-slate-400 mt-4 font-medium"
            key={Math.floor(progress)}
            initial={{ opacity: 0.5 }}
            animate={{ opacity: 1 }}
          >
            {Math.min(Math.floor(progress), 100)}%
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default LoadingScreen
