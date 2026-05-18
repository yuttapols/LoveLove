import { motion } from 'framer-motion'
import FloatingParticles from './FloatingParticles'

const events = [
  {
    date: 'April 2024',
    title: 'First Meet',
    emoji: '👀',
    text: 'I saw you across the room. Our eyes met for just a second — but that second changed everything.',
    color: '#ff6987',
  },
  {
    date: 'May 2024',
    title: 'First Date',
    emoji: '🌹',
    text: 'You wore that dress. I couldn\'t stop smiling. We talked for hours and forgot the world existed.',
    color: '#e91e8c',
  },
  {
    date: 'July 2024',
    title: 'First Trip',
    emoji: '✈️',
    text: 'The first time we traveled together. Every city is more beautiful when you\'re by my side.',
    color: '#ff6987',
  },
  {
    date: 'September 2024',
    title: 'First Fight',
    emoji: '💔',
    text: 'We had our first fight. But we found our way back to each other. That\'s when I knew — we\'re worth fighting for.',
    color: '#c2185b',
  },
  {
    date: 'April 2025',
    title: 'First Anniversary',
    emoji: '🎂',
    text: 'One whole year. 365 days of you. And I\'d choose every single one of them again, without hesitation.',
    color: '#ff6987',
  },
]

export default function Timeline({ onNext }) {
  return (
    <div className="relative overflow-hidden py-20"
      style={{ background: 'radial-gradient(ellipse at center, #2d0d1a 0%, #1a0a12 100%)' }}>
      <FloatingParticles count={10} intensity={0.5} />

      <div className="max-w-3xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <p className="text-pink-400/70 text-sm tracking-widest uppercase mb-3">our journey</p>
          <h2 className="gradient-text text-4xl md:text-5xl font-bold" style={{ fontFamily: 'Playfair Display, serif' }}>
            Every Chapter of Us
          </h2>
        </motion.div>

        <div className="relative">
          {/* Center line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2"
            style={{ background: 'linear-gradient(to bottom, transparent, #ff6987, #e91e8c, #ff6987, transparent)' }} />

          {events.map((event, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: i % 2 === 0 ? -60 : 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className={`relative flex items-center mb-16 ${i % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
            >
              {/* Content */}
              <div className={`w-5/12 ${i % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                <div className="romantic-glass rounded-2xl p-6">
                  <p className="text-pink-400/70 text-xs tracking-widest uppercase mb-1">{event.date}</p>
                  <h3 className="text-white text-xl font-bold mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>
                    {event.title}
                  </h3>
                  <p className="text-pink-200/70 text-sm leading-relaxed" style={{ fontFamily: 'Lato, sans-serif' }}>
                    {event.text}
                  </p>
                </div>
              </div>

              {/* Center dot */}
              <div className="absolute left-1/2 -translate-x-1/2 z-10">
                <motion.div
                  whileInView={{ scale: [0, 1.3, 1] }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  className="w-12 h-12 rounded-full flex items-center justify-center text-2xl"
                  style={{
                    background: `radial-gradient(circle, ${event.color}, #1a0a12)`,
                    boxShadow: `0 0 20px ${event.color}80`,
                    border: `2px solid ${event.color}`,
                  }}
                >
                  {event.emoji}
                </motion.div>
              </div>

              {/* Empty side */}
              <div className="w-5/12" />
            </motion.div>
          ))}
        </div>

        <div className="flex justify-center mt-10">
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(255,105,135,0.7)' }}
            whileTap={{ scale: 0.95 }}
            onClick={onNext}
            className="px-10 py-4 rounded-full text-white font-semibold text-lg border-0 cursor-pointer"
            style={{ background: 'linear-gradient(135deg, #ff6987, #e91e8c)', fontFamily: 'Lato, sans-serif' }}
          >
            The Final Chapter ✨
          </motion.button>
        </div>
      </div>
    </div>
  )
}
