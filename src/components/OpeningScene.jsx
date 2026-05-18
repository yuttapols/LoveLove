import { motion } from 'framer-motion'
import FloatingParticles from './FloatingParticles'

export default function OpeningScene({ onStart }) {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ background: 'radial-gradient(ellipse at center, #3d0f1f 0%, #1a0a12 60%, #0d0508 100%)' }}>

      <FloatingParticles count={30} intensity={1} />

      {/* Glow orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-20"
        style={{ background: 'radial-gradient(circle, #ff6987, transparent)', filter: 'blur(60px)' }} />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full opacity-15"
        style={{ background: 'radial-gradient(circle, #ffb6c1, transparent)', filter: 'blur(80px)' }} />

      <div className="relative z-10 text-center px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
          className="text-7xl mb-6 heartbeat-anim inline-block"
        >
          💗
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="font-dancing text-pink-300 text-xl mb-3 tracking-widest"
          style={{ fontFamily: 'Dancing Script, cursive' }}
        >
          — a love story —
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="gradient-text font-playfair text-5xl md:text-7xl font-bold leading-tight mb-6"
          style={{ fontFamily: 'Playfair Display, serif' }}
        >
          สวัสดี ผกานริมล<br />
          <span className="text-4xl md:text-5xl">แฟนคนสวยของฉัน</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 1 }}
          className="text-pink-200/70 text-lg md:text-xl mb-4 max-w-md mx-auto leading-relaxed font-lato"
          style={{ fontFamily: 'Lato, sans-serif' }}
        >
          ถ้าอยากรู้อะไร ให้กดปุ่ม ด้านล่างสิ<br />
          จะได้รู้ว่ามีอะไร....
        </motion.p>

        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.8, duration: 0.8 }}
          whileHover={{ scale: 1.08, boxShadow: '0 0 60px rgba(255,105,135,0.8)' }}
          whileTap={{ scale: 0.95 }}
          onClick={onStart}
          className="glow-pulse px-10 py-4 rounded-full text-white font-semibold text-lg tracking-wider cursor-pointer border-0"
          style={{
            background: 'linear-gradient(135deg, #ff6987, #e91e8c)',
            fontFamily: 'Lato, sans-serif',
          }}
        >
          เรื่องราวของเรา.. ✨
        </motion.button>

      </div>
    </div>
  )
}
