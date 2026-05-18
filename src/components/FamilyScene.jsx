import { motion } from 'framer-motion'
import FloatingParticles from './FloatingParticles'
import e1 from '../assets/E_1.jpg'
import e2 from '../assets/E_2.jpg'
import e3 from '../assets/E_3.jpg'
import e4 from '../assets/E_4.jpg'

const photos = [
  { src: e1, rotate: -1.5 },
  { src: e2, rotate: 1.2 },
  { src: e3, rotate: -1 },
  { src: e4, rotate: 0.8 },
]

export default function FamilyScene({ onNext }) {
  return (
    <div className="relative overflow-hidden"
      style={{ background: 'radial-gradient(ellipse at center, #0d1f0d 0%, #0d1a12 50%, #1a0a12 100%)', minHeight: '100vh' }}>
      <FloatingParticles count={20} intensity={0.9} />

      <div className="relative z-10 max-w-xl mx-auto px-6 py-16">

        {/* Title */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, type: 'spring', stiffness: 120 }}
          className="text-center mb-10"
        >
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="text-5xl mb-4 inline-block"
          >
            🏠
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-emerald-300/60 text-sm tracking-widest uppercase mb-3"
            style={{ fontFamily: 'Lato, sans-serif' }}
          >
            — ครอบครัวของเรา —
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-3xl md:text-4xl font-bold leading-snug mb-4"
            style={{
              fontFamily: 'Playfair Display, serif',
              background: 'linear-gradient(135deg, #6ee7b7, #34d399, #a7f3d0)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            ตอนนี้ เราอยู่เป็นครอบครัว
          </motion.h2>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="flex items-center justify-center gap-3 text-2xl mb-2"
          >
            {['👨', '❤️', '👩', '🐾'].map((e, i) => (
              <motion.span
                key={i}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 1 + i * 0.15, type: 'spring', stiffness: 200 }}
                className="inline-block"
              >
                {e}
              </motion.span>
            ))}
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.6 }}
            className="text-emerald-200/60 text-base"
            style={{ fontFamily: 'Dancing Script, cursive', fontSize: '1.3rem' }}
          >
            มีพ่อ แม่ลูก และ (ลูกน้อย)
          </motion.p>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 1.8, duration: 0.8 }}
            className="h-px mx-auto mt-5 mb-10"
            style={{
              background: 'linear-gradient(to right, transparent, #34d399, #6ee7b7, #34d399, transparent)',
              maxWidth: '300px',
            }}
          />
        </motion.div>

        {/* Photos stacked */}
        <div className="flex flex-col items-center gap-8">
          {photos.map((photo, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 60, rotate: photo.rotate * 2 }}
              whileInView={{ opacity: 1, y: 0, rotate: photo.rotate }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ delay: i * 0.15, duration: 0.7, type: 'spring', stiffness: 100 }}
              whileHover={{ scale: 1.02, rotate: 0, boxShadow: '0 20px 60px rgba(52,211,153,0.45)' }}
              style={{
                background: 'white',
                padding: '12px 12px 50px',
                width: '100%',
                maxWidth: '380px',
                boxShadow: '0 8px 30px rgba(0,0,0,0.5), 0 0 40px rgba(52,211,153,0.15)',
                transform: `rotate(${photo.rotate}deg)`,
              }}
            >
              <img src={photo.src} alt="" className="w-full object-cover"
                style={{ height: '320px', display: 'block' }} />
              <div className="flex justify-center mt-3">
                <span style={{ fontSize: '1.1rem' }}>
                  {['🏠', '🐾', '💚', '✨'][i]}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Next */}
        <div className="flex justify-center mt-14">
          <motion.button
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(52,211,153,0.6)' }}
            whileTap={{ scale: 0.95 }}
            onClick={onNext}
            className="px-10 py-4 rounded-full text-white font-semibold text-lg border-0 cursor-pointer"
            style={{ background: 'linear-gradient(135deg, #34d399, #059669)', fontFamily: 'Lato, sans-serif' }}
          >
            ต่อไป 💚
          </motion.button>
        </div>
      </div>
    </div>
  )
}
