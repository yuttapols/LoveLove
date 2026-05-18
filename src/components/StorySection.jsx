import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import FloatingParticles from './FloatingParticles'
import cap1 from '../assets/Cap_1.jpg'
import cap2 from '../assets/Cap_2.jpg'
import cap3 from '../assets/Cap_3.jpg'
import tap1 from '../assets/Tap_1.jpg'
import tap2 from '../assets/Tap_2.jpg'
import tap3 from '../assets/Tap_3.jpg'
import a1 from '../assets/A_1.jpg'
import a2 from '../assets/A_2.jpg'
import a3 from '../assets/A_3.jpg'

const stories = [
  {
    id: 1,
    quote: 'ยังจำวันแรกที่เราเจอกันได้ไหม',
    text: 'วันแรกที่เจอกัน ร้าน ปัง ป้อง ปัง โจ้ผู้เพิ่งวิ่งเสร็จ เธอ คนที่เพิ่งทำ อ่อมต้มปลาแดก มาเพราะ โดนโจ้กดดัน ถ้าไม่มาจะได้กลับ กรุงเทพฯแล้ว',
    emoji: '🌸',
    photos: [cap1, cap2, cap3],
    frame: 'polaroid',
  },
  {
    id: 2,
    quote: 'อีกไม่นาน เราก็เจอกันบ่อยขึ้นมา ได้ของขวัญชิ้นแรก',
    text: 'ซึ่งของขวัญ โจ้ก็ไม่รู้ว่า จริงๆ แล้วมันคือของแทนใจ ก็ว่าอยู่ ทำไมถึงสำคัญขนาดนั้น ตอนนี้เข้าใจลึกซึ้งแล้วค่าบบบ',
    emoji: '💫',
    photos: [tap1, tap2, tap3],
    frame: 'film',
  },
  {
    id: 3,
    quote: 'ฉันจำได้ดี วันที่เธอบอกว่า ยืมสายชาร์ท..',
    text: 'มันคือแผนของเธอออออ แน่นอนน',
    emoji: '📖',
    photos: [a1, a2],
    frame: 'dual',
    extraPhoto: a3,
    extraCaption: 'แต่น แต๊น แต๊นนน มาเจอกับลูกชาย กองทัพผู้น่ารักที่สุดในโลก 🐾',
  },
]

// ---------- Film strip ----------
function FilmHoles() {
  return (
    <div className="flex justify-around px-1 py-1">
      {Array.from({ length: 7 }).map((_, i) => (
        <div key={i} className="w-3 h-4 rounded-sm" style={{ background: '#1a0a12' }} />
      ))}
    </div>
  )
}

const slideVariants = {
  enter: (dir) => ({ x: dir > 0 ? '100%' : '-100%', opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (dir) => ({ x: dir > 0 ? '-100%' : '100%', opacity: 0 }),
}

function FilmSlider({ photos }) {
  const [current, setCurrent] = useState(0)
  const [direction, setDirection] = useState(1)

  const go = (next) => { setDirection(next > current ? 1 : -1); setCurrent(next) }
  const prev = () => go((current - 1 + photos.length) % photos.length)
  const next = () => go((current + 1) % photos.length)

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }} transition={{ delay: 0.6, duration: 0.8 }}
      className="mb-8"
    >
      <div className="relative mx-auto" style={{
        maxWidth: '360px', background: '#2a1a00', borderRadius: '6px',
        boxShadow: '0 10px 40px rgba(0,0,0,0.7), 0 0 60px rgba(255,105,135,0.25)',
        transform: 'rotate(1deg)', border: '2px solid #3d2800',
      }}>
        <FilmHoles />
        <div className="relative overflow-hidden mx-2" style={{ height: '280px', background: '#111' }}>
          <AnimatePresence initial={false} custom={direction} mode="popLayout">
            <motion.img key={current} src={photos[current]} alt="" custom={direction}
              variants={slideVariants} initial="enter" animate="center" exit="exit"
              transition={{ duration: 0.45, ease: [0.4, 0, 0.2, 1] }}
              className="absolute inset-0 w-full h-full object-cover"
              style={{ willChange: 'transform', filter: 'sepia(0.15) contrast(1.05)' }}
            />
          </AnimatePresence>
          <div className="absolute inset-0 pointer-events-none"
            style={{ background: 'radial-gradient(ellipse at center, transparent 60%, rgba(0,0,0,0.55))' }} />
          <button onClick={prev} className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full flex items-center justify-center text-white text-lg border-0 cursor-pointer z-10"
            style={{ background: 'rgba(255,105,135,0.6)', backdropFilter: 'blur(6px)' }}>‹</button>
          <button onClick={next} className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full flex items-center justify-center text-white text-lg border-0 cursor-pointer z-10"
            style={{ background: 'rgba(255,105,135,0.6)', backdropFilter: 'blur(6px)' }}>›</button>
          <div className="absolute bottom-2 right-3 text-yellow-300/60 text-xs font-mono">
            {String(current + 1).padStart(2, '0')} / {String(photos.length).padStart(2, '0')}
          </div>
        </div>
        <FilmHoles />
        <div className="flex justify-center gap-2 pb-2">
          {photos.map((_, i) => (
            <button key={i} onClick={() => go(i)} className="rounded-full border-0 cursor-pointer transition-all duration-300"
              style={{ width: current === i ? '20px' : '7px', height: '7px', background: current === i ? '#ff6987' : '#5a3a1a' }} />
          ))}
        </div>
      </div>
    </motion.div>
  )
}

// ---------- Polaroid slider ----------
function PhotoSlider({ photos }) {
  const [current, setCurrent] = useState(0)
  const [direction, setDirection] = useState(1)
  if (!photos.length) return null

  const go = (next) => { setDirection(next > current ? 1 : -1); setCurrent(next) }
  const prev = () => go((current - 1 + photos.length) % photos.length)
  const next = () => go((current + 1) % photos.length)

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }} transition={{ delay: 0.6, duration: 0.8 }}
      className="mb-8"
    >
      <div className="relative mx-auto" style={{
        background: 'white', padding: '10px 10px 48px', maxWidth: '380px',
        boxShadow: '0 8px 32px rgba(0,0,0,0.5), 0 0 60px rgba(255,105,135,0.35)',
        transform: 'rotate(-1deg)',
      }}>
        <div className="relative overflow-hidden" style={{ height: '300px', background: '#111' }}>
          <AnimatePresence initial={false} custom={direction} mode="popLayout">
            <motion.img key={current} src={photos[current]} alt="" custom={direction}
              variants={slideVariants} initial="enter" animate="center" exit="exit"
              transition={{ duration: 0.45, ease: [0.4, 0, 0.2, 1] }}
              className="absolute inset-0 w-full h-full object-cover" style={{ willChange: 'transform' }}
            />
          </AnimatePresence>
          <div className="absolute inset-0 pointer-events-none"
            style={{ background: 'linear-gradient(to bottom, rgba(255,182,193,0.06), rgba(0,0,0,0.25))' }} />
          {photos.length > 1 && (
            <>
              <button onClick={prev} className="absolute left-2 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full flex items-center justify-center text-white text-xl border-0 cursor-pointer z-10"
                style={{ background: 'rgba(255,105,135,0.55)', backdropFilter: 'blur(6px)' }}>‹</button>
              <button onClick={next} className="absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full flex items-center justify-center text-white text-xl border-0 cursor-pointer z-10"
                style={{ background: 'rgba(255,105,135,0.55)', backdropFilter: 'blur(6px)' }}>›</button>
            </>
          )}
        </div>
        <div className="flex justify-center items-center gap-2 mt-3">
          {photos.map((_, i) => (
            <button key={i} onClick={() => go(i)} className="rounded-full border-0 cursor-pointer transition-all duration-300"
              style={{ width: current === i ? '20px' : '7px', height: '7px', background: current === i ? '#ff6987' : '#e5c0cc' }} />
          ))}
        </div>
      </div>
    </motion.div>
  )
}

// ---------- Dual frame (scrapbook) ----------
function DualFrame({ photos }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }} transition={{ delay: 0.6, duration: 0.8 }}
      className="mb-8"
    >
      {/* Scrapbook backing */}
      <div className="relative mx-auto" style={{
        maxWidth: '400px',
        background: 'linear-gradient(135deg, #fdf0f5, #fff0f5)',
        padding: '16px',
        borderRadius: '4px',
        boxShadow: '0 8px 40px rgba(0,0,0,0.5), 0 0 60px rgba(255,105,135,0.3)',
        transform: 'rotate(-0.5deg)',
      }}>
        {/* Decorative washi tape top */}
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-24 h-6 rounded-sm z-10 opacity-80"
          style={{ background: 'linear-gradient(135deg, rgba(255,105,135,0.6), rgba(255,182,193,0.7))', backdropFilter: 'blur(2px)' }} />

        <div className="flex gap-3">
          {/* Photo 1 — tilted left */}
          <motion.div
            initial={{ rotate: -4, opacity: 0 }} whileInView={{ rotate: -3, opacity: 1 }}
            viewport={{ once: true }} transition={{ delay: 0.7, duration: 0.6 }}
            className="flex-1"
            style={{
              background: 'white', padding: '6px 6px 28px',
              boxShadow: '3px 3px 12px rgba(0,0,0,0.25)',
              transform: 'rotate(-3deg)',
            }}
          >
            <img src={photos[0]} alt="" className="w-full object-cover" style={{ height: '160px' }} />
            <div className="text-center mt-2">
              <span className="text-gray-400 text-xs" style={{ fontFamily: 'Dancing Script, cursive' }}>💕</span>
            </div>
          </motion.div>

          {/* Photo 2 — tilted right */}
          <motion.div
            initial={{ rotate: 4, opacity: 0 }} whileInView={{ rotate: 3, opacity: 1 }}
            viewport={{ once: true }} transition={{ delay: 0.85, duration: 0.6 }}
            className="flex-1"
            style={{
              background: 'white', padding: '6px 6px 28px',
              boxShadow: '3px 3px 12px rgba(0,0,0,0.25)',
              transform: 'rotate(3deg)',
            }}
          >
            <img src={photos[1]} alt="" className="w-full object-cover" style={{ height: '160px' }} />
            <div className="text-center mt-2">
              <span className="text-gray-400 text-xs" style={{ fontFamily: 'Dancing Script, cursive' }}>✨</span>
            </div>
          </motion.div>
        </div>

        {/* Decorative corner stickers */}
        <div className="absolute bottom-2 right-4 text-lg">🌸</div>
        <div className="absolute bottom-2 left-4 text-lg">🌸</div>
      </div>
    </motion.div>
  )
}

// ---------- Single extra photo with caption ----------
function ExtraPhotoCard({ photo, caption }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.9 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: 0.4, duration: 0.7, type: 'spring', stiffness: 100 }}
      className="mt-6 mb-2"
    >
      <div className="relative mx-auto" style={{ maxWidth: '400px' }}>
        {/* Glowing border frame */}
        <div style={{
          padding: '3px',
          background: 'linear-gradient(135deg, #ff6987, #ffb6c1, #e91e8c, #ff6987)',
          backgroundSize: '300% 300%',
          animation: 'shimmer 3s linear infinite',
          borderRadius: '16px',
          boxShadow: '0 0 30px rgba(255,105,135,0.6), 0 0 60px rgba(255,105,135,0.3)',
        }}>
          <div style={{ borderRadius: '14px', overflow: 'hidden', background: '#111' }}>
            <img src={photo} alt="" className="w-full object-cover" style={{ height: '380px', display: 'block' }} />
          </div>
        </div>

        {/* Caption tag */}
        <motion.div
          initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ delay: 0.9, duration: 0.5 }}
          className="mt-4 text-center"
          style={{
            padding: '3px',
            background: 'linear-gradient(135deg, #ff6987, #ffb6c1, #e91e8c, #ff6987)',
            backgroundSize: '300% 300%',
            animation: 'shimmer 3s linear infinite',
            borderRadius: '16px',
            boxShadow: '0 0 20px rgba(255,105,135,0.4)',
          }}
        >
          <div className="rounded-2xl px-5 py-3" style={{ background: 'rgba(26,10,18,0.85)', backdropFilter: 'blur(12px)' }}>
            <p className="text-pink-200 leading-relaxed" style={{ fontFamily: 'Dancing Script, cursive', fontSize: '1.2rem' }}>
              {caption}
            </p>
          </div>
        </motion.div>
      </div>
    </motion.div>
  )
}

// ---------- Typewriter ----------
function TypewriterText({ text, delay = 0 }) {
  return (
    <motion.span
      initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.05 * text.length, ease: 'linear' }}
    >
      {text}
    </motion.span>
  )
}

// ---------- Heart burst overlay ----------
const BURST_HEARTS = ['❤️','💕','💗','💖','💓','💝','🌸','✨']

function HeartBurst({ onDone }) {
  const hearts = Array.from({ length: 24 }, (_, i) => {
    const angle = (i / 24) * 360
    const dist = 80 + Math.random() * 180
    const rad = (angle * Math.PI) / 180
    return {
      x: Math.cos(rad) * dist,
      y: Math.sin(rad) * dist,
      emoji: BURST_HEARTS[i % BURST_HEARTS.length],
      size: 24 + Math.random() * 28,
      delay: Math.random() * 0.15,
    }
  })

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      onAnimationComplete={onDone}
    >
      {/* White flash */}
      <motion.div
        className="absolute inset-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0.6, 0] }}
        transition={{ duration: 0.5 }}
        style={{ background: 'radial-gradient(circle, rgba(255,182,193,0.9), rgba(255,105,135,0.4))' }}
      />

      {/* Center zoom heart */}
      <motion.div
        initial={{ scale: 0, opacity: 1 }}
        animate={{ scale: [0, 1.5, 8], opacity: [1, 1, 0] }}
        transition={{ duration: 0.7, ease: [0.2, 0, 0.8, 1] }}
        style={{ fontSize: '80px', position: 'absolute' }}
      >
        ❤️
      </motion.div>

      {/* Burst hearts */}
      {hearts.map((h, i) => (
        <motion.div
          key={i}
          initial={{ x: 0, y: 0, scale: 0, opacity: 1 }}
          animate={{ x: h.x, y: h.y, scale: [0, 1.2, 0.8], opacity: [1, 1, 0] }}
          transition={{ duration: 0.7, delay: h.delay, ease: 'easeOut' }}
          style={{ position: 'absolute', fontSize: h.size, pointerEvents: 'none' }}
        >
          {h.emoji}
        </motion.div>
      ))}
    </motion.div>
  )
}

// ---------- Main ----------
export default function StorySection({ onNext }) {
  const [bursting, setBursting] = useState(false)

  const handleNext = () => {
    setBursting(true)
    setTimeout(onNext, 900)
  }

  return (
    <div className="relative">
      {stories.map((story) => (
        <div
          key={story.id}
          className="relative min-h-screen flex items-center justify-center overflow-hidden"
          style={{ background: 'radial-gradient(ellipse at center, #2d0d1a 0%, #1a0a12 100%)' }}
        >
          <FloatingParticles count={12} intensity={0.7} />
          <div className="absolute inset-0 opacity-5" style={{
            backgroundImage: 'repeating-linear-gradient(45deg, #ff6987 0px, #ff6987 1px, transparent 1px, transparent 20px)',
          }} />

          <div className="relative z-10 w-full max-w-2xl mx-auto text-center px-8 py-20">
            <motion.div
              initial={{ opacity: 0, scale: 0.5, rotate: -10 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.8 }}
              className="text-6xl mb-8 inline-block"
            >
              {story.emoji}
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: 0.3, duration: 0.8 }}
              className="gradient-text text-3xl md:text-4xl font-bold mb-6 leading-tight"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              <TypewriterText text={story.quote} delay={0.4} />
            </motion.h2>

            {/* Photos */}
            {story.frame === 'film' && <FilmSlider photos={story.photos} />}
            {story.frame === 'polaroid' && <PhotoSlider photos={story.photos} />}
            {story.frame === 'dual' && <DualFrame photos={story.photos} />}

            {/* Main text */}
            <motion.div
              initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
              viewport={{ once: true }} transition={{ delay: 0.8, duration: 1 }}
              className="romantic-glass rounded-2xl p-8 mb-8"
            >
              <p className="text-pink-100/80 leading-relaxed italic"
                style={{ fontFamily: 'Dancing Script, cursive', fontSize: '1.5rem' }}>
                "{story.text}"
              </p>
            </motion.div>

            {/* Extra single photo for story 3 */}
            {story.extraPhoto && (
              <ExtraPhotoCard photo={story.extraPhoto} caption={story.extraCaption} />
            )}

            <motion.div
              initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }}
              viewport={{ once: true }} transition={{ delay: 1, duration: 0.8 }}
              className="h-px bg-gradient-to-r from-transparent via-pink-400 to-transparent mt-8"
            />
          </div>
        </div>
      ))}

      <div className="flex justify-center py-12"
        style={{ background: 'radial-gradient(ellipse at center, #2d0d1a 0%, #1a0a12 100%)' }}>
        <motion.button
          whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(255,105,135,0.7)' }}
          whileTap={{ scale: 0.95 }} onClick={handleNext}
          className="px-10 py-4 rounded-full text-white font-semibold text-lg tracking-wider border-0 cursor-pointer"
          style={{ background: 'linear-gradient(135deg, #ff6987, #e91e8c)', fontFamily: 'Lato, sans-serif' }}
        >
          เปิดดูอีกหน่อย 💕
        </motion.button>
      </div>

      <AnimatePresence>
        {bursting && <HeartBurst onDone={() => setBursting(false)} />}
      </AnimatePresence>
    </div>
  )
}
