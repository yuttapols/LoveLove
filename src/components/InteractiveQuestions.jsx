import { motion } from 'framer-motion'
import FloatingParticles from './FloatingParticles'
import b1 from '../assets/B_1.jpg'
import b2 from '../assets/B_2.jpg'
import b3 from '../assets/B_3.jpg'

const photos = [
  { src: b1, rotate: -1.5 },
  { src: b2, rotate: 1 },
  { src: b3, rotate: -0.8 },
]

const titleWords = [
  { text: '09', color: '#ff6987' },
  { text: '/', color: '#ffb6c1' },
  { text: '05', color: '#e91e8c' },
  { text: '/', color: '#ffb6c1' },
  { text: '2568', color: '#ff6987' },
]

export default function InteractiveQuestions({ onNext }) {
  return (
    <div
      className="relative overflow-hidden"
      style={{ background: 'radial-gradient(ellipse at center, #2d0d1a 0%, #1a0a12 100%)', minHeight: '100vh' }}
    >
      <FloatingParticles count={18} intensity={0.8} />

      <div className="relative z-10 max-w-xl mx-auto px-6 py-16">

        {/* Surprise title */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, type: 'spring', stiffness: 120 }}
          className="text-center mb-4"
        >
          <motion.div
            animate={{ rotate: [0, -3, 3, -2, 2, 0] }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="text-5xl mb-4 inline-block"
          >
            🎉
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-pink-300/70 text-sm tracking-widest uppercase mb-3"
            style={{ fontFamily: 'Lato, sans-serif' }}
          >
            — วันพิเศษของเรา —
          </motion.p>

          {/* Colorful date */}
          <div className="flex items-center justify-center flex-wrap gap-1 mb-3">
            {titleWords.map((w, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 30, scale: 0.5 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: 0.5 + i * 0.12, type: 'spring', stiffness: 200 }}
                style={{
                  color: w.color,
                  fontFamily: 'Playfair Display, serif',
                  fontSize: '3.2rem',
                  fontWeight: 700,
                  textShadow: `0 0 20px ${w.color}99, 0 0 40px ${w.color}55`,
                  lineHeight: 1,
                }}
              >
                {w.text}
              </motion.span>
            ))}
          </div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.7 }}
            className="text-2xl font-bold mb-2"
            style={{
              fontFamily: 'Dancing Script, cursive',
              background: 'linear-gradient(135deg, #ff6987, #ffb6c1, #e91e8c)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            วันที่ขอครบ ครบรอบของเรา
          </motion.h2>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 1.6, duration: 0.8 }}
            className="h-px mx-auto mt-4 mb-10"
            style={{
              background: 'linear-gradient(to right, transparent, #ff6987, #e91e8c, #ff6987, transparent)',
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
              whileHover={{ scale: 1.02, rotate: 0, boxShadow: '0 20px 60px rgba(255,105,135,0.5)' }}
              style={{
                background: 'white',
                padding: '12px 12px 50px',
                width: '100%',
                maxWidth: '380px',
                boxShadow: '0 8px 30px rgba(0,0,0,0.5), 0 0 40px rgba(255,105,135,0.2)',
                transform: `rotate(${photo.rotate}deg)`,
              }}
            >
              <img
                src={photo.src}
                alt=""
                className="w-full object-cover"
                style={{ height: '320px', display: 'block' }}
              />
              <div className="flex justify-center items-center mt-3 gap-1">
                {['💕', '❤️', '💕'][i] && (
                  <span style={{ fontFamily: 'Dancing Script, cursive', color: '#e91e8c', fontSize: '1.1rem' }}>
                    {['💕', '❤️', '💕'][i]}
                  </span>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Next button */}
        <div className="flex justify-center mt-14">
          <motion.button
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(255,105,135,0.7)' }}
            whileTap={{ scale: 0.95 }}
            onClick={onNext}
            className="px-10 py-4 rounded-full text-white font-semibold text-lg border-0 cursor-pointer"
            style={{ background: 'linear-gradient(135deg, #ff6987, #e91e8c)', fontFamily: 'Lato, sans-serif' }}
          >
            ต่อไป 💗
          </motion.button>
        </div>
      </div>
    </div>
  )
}
