import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import music from '../assets/music.m4a'

export default function MusicPlayer() {
  const [playing, setPlaying] = useState(false)
  const audioRef = useRef(null)

  // autoplay on mount — if browser blocks it, start on first user interaction
  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    const tryPlay = () => {
      audio.play().then(() => setPlaying(true)).catch(() => {})
    }

    tryPlay()

    const onInteract = () => {
      if (!playing) tryPlay()
      window.removeEventListener('click', onInteract)
      window.removeEventListener('touchstart', onInteract)
    }

    window.addEventListener('click', onInteract)
    window.addEventListener('touchstart', onInteract)

    return () => {
      window.removeEventListener('click', onInteract)
      window.removeEventListener('touchstart', onInteract)
    }
  }, [])

  const toggle = () => {
    const audio = audioRef.current
    if (!audio) return
    if (playing) {
      audio.pause()
      setPlaying(false)
    } else {
      audio.play().then(() => setPlaying(true)).catch(() => {})
    }
  }

  return (
    <>
      <audio ref={audioRef} src={music} loop />

      <motion.div
        initial={{ opacity: 0, x: 60 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 2, duration: 0.8 }}
        className="fixed bottom-6 right-6 z-50"
      >
        <div className="romantic-glass rounded-2xl p-3 flex items-center gap-3">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={toggle}
            className="w-10 h-10 rounded-full flex items-center justify-center border-0 cursor-pointer text-lg"
            style={{ background: 'linear-gradient(135deg, #ff6987, #e91e8c)' }}
          >
            {playing ? '⏸' : '▶'}
          </motion.button>

          <AnimatePresence>
            {playing && (
              <motion.div
                initial={{ width: 0, opacity: 0 }}
                animate={{ width: 'auto', opacity: 1 }}
                exit={{ width: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <div className="flex items-center gap-1 pr-2">
                  {[1, 2, 3, 4].map(i => (
                    <motion.div
                      key={i}
                      className="w-1 rounded-full"
                      style={{ background: '#ff6987' }}
                      animate={{ height: ['8px', '20px', '8px'] }}
                      transition={{ repeat: Infinity, duration: 0.6, delay: i * 0.1 }}
                    />
                  ))}
                  <span className="text-pink-300 text-xs ml-2 whitespace-nowrap" style={{ fontFamily: 'Lato, sans-serif' }}>
                    Our Song 🎵
                  </span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </>
  )
}
