import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

function Petal({ delay, duration, left, size }) {
  return (
    <motion.div
      initial={{ y: -20, x: 0, opacity: 1, rotate: 0 }}
      animate={{ y: '110vh', x: (Math.random() - 0.5) * 200, opacity: 0, rotate: 720 }}
      transition={{ delay, duration, ease: 'linear', repeat: Infinity, repeatDelay: Math.random() * 3 }}
      className="absolute text-pink-300 pointer-events-none select-none"
      style={{ left: `${left}%`, top: -20, fontSize: size }}
    >
      🌸
    </motion.div>
  )
}

export default function FinalScene() {
  const petals = Array.from({ length: 20 }, (_, i) => ({
    delay: i * 0.4,
    duration: 4 + Math.random() * 4,
    left: Math.random() * 100,
    size: `${14 + Math.random() * 20}px`,
  }))

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ background: 'radial-gradient(ellipse at center, #4a0f22 0%, #1a0a12 60%, #0d0508 100%)' }}>

      {/* Petals */}
      {petals.map((p, i) => <Petal key={i} {...p} />)}

      {/* Glow rings */}
      {[1, 2, 3].map(i => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            width: `${200 + i * 120}px`,
            height: `${200 + i * 120}px`,
            border: '1px solid rgba(255,105,135,0.2)',
          }}
          animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.6, 0.3] }}
          transition={{ repeat: Infinity, duration: 2 + i * 0.5, delay: i * 0.3 }}
        />
      ))}

      {/* Stars */}
      {Array.from({ length: 30 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-yellow-200 pointer-events-none"
          style={{ left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%`, fontSize: `${4 + Math.random() * 8}px` }}
          animate={{ opacity: [0, 1, 0], scale: [0, 1, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 + Math.random() * 2, delay: Math.random() * 3 }}
        >
          ✦
        </motion.div>
      ))}

      <div className="relative z-10 text-center px-6 max-w-3xl mx-auto">
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
          className="inline-block heartbeat-anim mb-8"
          style={{ fontSize: '8rem' }}
        >
          ❤️
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 1 }}
        >
          <p className="text-pink-400/70 text-sm tracking-widest uppercase mb-4">— the ending —</p>
          <h2
            className="gradient-text text-4xl md:text-5xl font-bold mb-8 leading-tight"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            ขอบคุณ เธอมาก<br />
            ต่อไปนี้ฉันจะดูแลเธออย่างดี
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6, duration: 1.2 }}
          className="romantic-glass rounded-3xl p-10 mb-10"
        >
          <p
            className="text-pink-100 leading-relaxed"
            style={{ fontFamily: 'Dancing Script, cursive', fontSize: '1.9rem', lineHeight: '1.7' }}
          >
            "ขอสาบานต่อหน้าสิ่งศักดิ์สิทธิ์<br />
            ฉันจะขออยู่เคียงข้างเธอจนแก่เฒ่า<br />
            จะไม่มีทางทำให้เธอเสียใจ"
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.4, duration: 1 }}
        >
          <div className="h-px bg-gradient-to-r from-transparent via-pink-400 to-transparent mb-8" />
          <p className="text-pink-300/60 text-lg italic" style={{ fontFamily: 'Playfair Display, serif' }}>
            — forever yours —
          </p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 3, duration: 1 }}
            className="mt-8 flex justify-center gap-3 text-3xl"
          >
            {['💗', '✨', '💍', '✨', '💗'].map((e, i) => (
              <motion.span
                key={i}
                animate={{ y: [0, -8, 0] }}
                transition={{ repeat: Infinity, duration: 1.5, delay: i * 0.2 }}
                className="inline-block"
              >
                {e}
              </motion.span>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}
