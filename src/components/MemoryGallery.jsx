import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const photos = [
  { id: 1, emoji: '🌸', caption: 'Our first walk together', date: 'May 2024', color: '#ffb6c1', rotate: -3 },
  { id: 2, emoji: '🍣', caption: 'That sushi date you loved', date: 'June 2024', color: '#ffd6e0', rotate: 2 },
  { id: 3, emoji: '🌅', caption: 'Watching the sunset', date: 'July 2024', color: '#ffb6c1', rotate: -1 },
  { id: 4, emoji: '☕', caption: 'Lazy Sunday mornings', date: 'August 2024', color: '#fce4ec', rotate: 3 },
  { id: 5, emoji: '🎆', caption: 'New Year\'s Eve magic', date: 'December 2024', color: '#ffd6e0', rotate: -2 },
  { id: 6, emoji: '✈️', caption: 'Our first trip together', date: 'October 2024', color: '#f8bbd0', rotate: 1 },
]

function PhotoCard({ photo, onClick }) {
  return (
    <motion.div
      whileHover={{ scale: 1.06, rotate: 0, zIndex: 10, boxShadow: '0 20px 60px rgba(255,105,135,0.5)' }}
      initial={{ opacity: 0, y: 40, rotate: photo.rotate }}
      whileInView={{ opacity: 1, y: 0, rotate: photo.rotate }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      onClick={() => onClick(photo)}
      className="polaroid cursor-pointer"
      style={{
        background: 'white',
        padding: '12px 12px 48px',
        transform: `rotate(${photo.rotate}deg)`,
        boxShadow: '0 4px 20px rgba(0,0,0,0.4), 0 0 40px rgba(255,105,135,0.15)',
      }}
    >
      <div
        className="w-full aspect-square flex items-center justify-center rounded-sm mb-1 relative overflow-hidden"
        style={{ background: `linear-gradient(135deg, ${photo.color}, #ffd6e0)`, minHeight: '160px' }}
      >
        {/* Film grain effect */}
        <div className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noise\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.65\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noise)\'/%3E%3C/svg%3E")',
          }} />
        {/* Dreamy overlay */}
        <div className="absolute inset-0 opacity-30"
          style={{ background: 'radial-gradient(circle at 30% 30%, rgba(255,255,255,0.6), transparent)' }} />
        <span className="text-6xl relative z-10">{photo.emoji}</span>
      </div>
      <div className="text-center mt-2">
        <p className="text-gray-600 text-xs font-medium" style={{ fontFamily: 'Lato, sans-serif' }}>{photo.caption}</p>
        <p className="text-gray-400 text-xs mt-1" style={{ fontFamily: 'Dancing Script, cursive' }}>{photo.date}</p>
      </div>
    </motion.div>
  )
}

export default function MemoryGallery({ onNext }) {
  const [selected, setSelected] = useState(null)

  return (
    <div className="relative min-h-screen overflow-hidden py-20"
      style={{ background: 'radial-gradient(ellipse at center, #2d0d1a 0%, #1a0a12 100%)' }}>

      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-pink-400/70 text-sm tracking-widest uppercase mb-3">our memories</p>
          <h2 className="gradient-text text-4xl md:text-5xl font-bold" style={{ fontFamily: 'Playfair Display, serif' }}>
            The Moments I Treasure
          </h2>
          <p className="text-pink-200/50 mt-4 text-lg" style={{ fontFamily: 'Dancing Script, cursive', fontSize: '1.3rem' }}>
            Click on a photo to remember...
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
          {photos.map(photo => (
            <PhotoCard key={photo.id} photo={photo} onClick={setSelected} />
          ))}
        </div>

        <div className="flex justify-center mt-16">
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(255,105,135,0.7)' }}
            whileTap={{ scale: 0.95 }}
            onClick={onNext}
            className="px-10 py-4 rounded-full text-white font-semibold text-lg border-0 cursor-pointer"
            style={{ background: 'linear-gradient(135deg, #ff6987, #e91e8c)', fontFamily: 'Lato, sans-serif' }}
          >
            Our Timeline →
          </motion.button>
        </div>
      </div>

      {/* Photo Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-6"
            style={{ background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(10px)' }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ scale: 0.5, rotate: -10 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0.5, rotate: 10 }}
              transition={{ type: 'spring', stiffness: 200 }}
              className="polaroid max-w-sm w-full"
              style={{ background: 'white', padding: '20px 20px 70px' }}
              onClick={e => e.stopPropagation()}
            >
              <div
                className="w-full aspect-square flex items-center justify-center rounded-sm relative overflow-hidden"
                style={{ background: `linear-gradient(135deg, ${selected.color}, #ffd6e0)`, minHeight: '240px' }}
              >
                <div className="absolute inset-0 opacity-30"
                  style={{ background: 'radial-gradient(circle at 30% 30%, rgba(255,255,255,0.7), transparent)' }} />
                <span className="text-9xl relative z-10">{selected.emoji}</span>
              </div>
              <div className="text-center mt-4">
                <p className="text-gray-700 font-semibold text-lg" style={{ fontFamily: 'Playfair Display, serif' }}>
                  {selected.caption}
                </p>
                <p className="text-gray-400 text-sm mt-1" style={{ fontFamily: 'Dancing Script, cursive', fontSize: '1.1rem' }}>
                  {selected.date}
                </p>
                <p className="text-pink-300 text-xs mt-3">tap anywhere to close</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
