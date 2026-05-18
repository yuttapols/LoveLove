import { useEffect, useRef } from 'react'

const PARTICLES = ['❤️', '💕', '💗', '💖', '✨', '🌸', '💫', '⭐']

const style = document.createElement('style')
style.textContent = `
  @keyframes floatParticle {
    0%, 100% { transform: translateY(0px) rotate(0deg); opacity: 0.6; }
    50% { transform: translateY(-18px) rotate(8deg); opacity: 1; }
  }
`
document.head.appendChild(style)

export default function FloatingParticles({ count = 20, intensity = 1 }) {
  const ref = useRef(null)

  useEffect(() => {
    const container = ref.current
    if (!container) return
    const total = Math.floor(count * intensity)
    const els = []

    for (let i = 0; i < total; i++) {
      const el = document.createElement('div')
      const duration = 2 + Math.random() * 4
      const delay = Math.random() * 3
      const size = 8 + Math.random() * 16
      el.textContent = PARTICLES[Math.floor(Math.random() * PARTICLES.length)]
      el.style.cssText = [
        'position:absolute',
        `left:${Math.random() * 100}%`,
        `top:${Math.random() * 100}%`,
        `font-size:${size}px`,
        `animation:floatParticle ${duration}s ease-in-out ${delay}s infinite`,
        `opacity:${0.3 + Math.random() * 0.5}`,
        'pointer-events:none',
        'user-select:none',
      ].join(';')
      container.appendChild(el)
      els.push(el)
    }

    return () => els.forEach(el => el.remove())
  }, [count, intensity])

  return <div ref={ref} style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }} />
}
