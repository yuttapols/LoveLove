import { useState, useCallback, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import FloatingParticles from './FloatingParticles'

export default function MarriageProposal({ onNext }) {
  const [pos, setPos] = useState({ x: 0, y: 0 })
  const [attempts, setAttempts] = useState(0)
  const [done, setDone] = useState(false)
  const containerRef = useRef(null)

  const fill = Math.min(attempts * 10, 100)
  const glowIntensity = fill / 100

  const escape = useCallback(() => {
    if (done) return
    const next = attempts + 1
    setAttempts(next)
    if (next * 10 >= 100) {
      setDone(true)
      setTimeout(onNext, 2200)
      return
    }
    const container = containerRef.current
    if (!container) return
    const { width, height } = container.getBoundingClientRect()
    setPos({
      x: (Math.random() - 0.5) * width * 0.55,
      y: (Math.random() - 0.5) * height * 0.35,
    })
  }, [attempts, done, onNext])

  return (
    <div
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        background: `radial-gradient(ellipse at center,
          rgba(180,30,60,${0.25 + glowIntensity * 0.5}) 0%,
          #1a0a12 70%)`,
        transition: 'background 0.4s ease',
      }}
    >
      <FloatingParticles count={15} intensity={1 + attempts * 0.15} />

      {/* Big bg heart grows */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <motion.div
          animate={{ scale: 1 + glowIntensity * 2, opacity: glowIntensity * 0.25 }}
          transition={{ duration: 0.4 }}
          style={{ fontSize: '300px', lineHeight: 1 }}
        >
          ❤️
        </motion.div>
      </div>

      <AnimatePresence mode="wait">
        {!done ? (
          <motion.div
            key="chase"
            className="relative z-10 text-center px-6 max-w-lg mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.5 }}
          >
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ repeat: Infinity, duration: 1.2 }}
              className="text-6xl mb-4 inline-block"
            >
              💍
            </motion.div>

            <h2
              className="gradient-text text-4xl md:text-5xl font-bold mb-3"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              จับฉันให้ได้สิ!
            </h2>

            <p className="text-pink-300/60 text-sm mb-6" style={{ fontFamily: 'Lato, sans-serif' }}>
              {fill < 30 && 'กดปุ่ม YES ให้ได้นะ 😏'}
              {fill >= 30 && fill < 60 && 'เกือบแล้ว… อย่าเพิ่งยอมแพ้! 😂'}
              {fill >= 60 && fill < 90 && 'มันหนีเร็วขึ้นแล้ว! 🏃💨'}
              {fill >= 90 && 'อีกนิดเดียว!! 💗'}
            </p>

            {/* Love meter */}
            <div className="mb-8 mx-auto max-w-xs">
              <div className="flex justify-between text-pink-300/60 text-xs mb-1" style={{ fontFamily: 'Lato, sans-serif' }}>
                <span>Love meter</span>
                <span>{fill}%</span>
              </div>
              <div className="h-3 bg-pink-900/50 rounded-full overflow-hidden">
                <motion.div
                  className="h-full rounded-full"
                  animate={{ width: `${fill}%` }}
                  transition={{ duration: 0.3 }}
                  style={{ background: 'linear-gradient(90deg, #ff6987, #e91e8c)' }}
                />
              </div>
            </div>

            {/* YES button — runs away */}
            <div className="relative h-24 flex items-center justify-center">
              <motion.button
                animate={{ x: pos.x, y: pos.y }}
                transition={{ type: 'spring', stiffness: 280, damping: 18 }}
                onHoverStart={escape}
                onTouchStart={escape}
                onClick={escape}
                className="absolute px-10 py-4 rounded-full text-white font-bold text-xl border-0 cursor-pointer"
                style={{
                  background: 'linear-gradient(135deg, #ff6987, #e91e8c)',
                  boxShadow: `0 0 ${20 + glowIntensity * 40}px rgba(255,105,135,${0.5 + glowIntensity * 0.5})`,
                  fontFamily: 'Lato, sans-serif',
                }}
                whileTap={{ scale: 0.95 }}
              >
                YES ❤️
              </motion.button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="done"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', stiffness: 120 }}
            className="relative z-10 text-center px-6"
          >
            <motion.div
              animate={{ scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] }}
              transition={{ repeat: Infinity, duration: 1 }}
              className="text-8xl mb-6 inline-block"
            >
              💍
            </motion.div>
            <h2
              className="gradient-text text-5xl font-bold mb-4"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              จับได้แล้ว! 🎉
            </h2>
            <p className="text-pink-200 text-2xl" style={{ fontFamily: 'Dancing Script, cursive', fontSize: '1.8rem' }}>
              นี่แหละ คือสิ่งที่ฉันรอ…
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
