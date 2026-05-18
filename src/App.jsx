import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import OpeningScene from './components/OpeningScene'
import StorySection from './components/StorySection'
import InteractiveQuestions from './components/InteractiveQuestions'
import EngagementScene from './components/EngagementScene'
import FamilyScene from './components/FamilyScene'
import MarriageProposal from './components/MarriageProposal'
import FinalScene from './components/FinalScene'
import MusicPlayer from './components/MusicPlayer'

const SCENES = ['opening', 'story', 'anniversary', 'engagement', 'family', 'proposal', 'final']
const DOT_SCENES = SCENES.slice(1, -1)

export default function App() {
  const [scene, setScene] = useState('opening')

  const goTo = (next) => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    setScene(next)
  }

  const renderScene = () => {
    switch (scene) {
      case 'opening':     return <OpeningScene onStart={() => goTo('story')} />
      case 'story':       return <StorySection onNext={() => goTo('anniversary')} />
      case 'anniversary': return <InteractiveQuestions onNext={() => goTo('engagement')} />
      case 'engagement':  return <EngagementScene onNext={() => goTo('family')} />
      case 'family':      return <FamilyScene onNext={() => goTo('proposal')} />
      case 'proposal':    return <MarriageProposal onNext={() => goTo('final')} />
      case 'final':       return <FinalScene />
      default:            return null
    }
  }

  return (
    <div style={{ fontFamily: 'Lato, sans-serif' }}>
      <MusicPlayer />

      {scene !== 'opening' && scene !== 'final' && (
        <div className="fixed top-4 left-1/2 z-50 flex gap-2" style={{ transform: 'translateX(-50%)' }}>
          {DOT_SCENES.map(s => (
            <div
              key={s}
              className="rounded-full transition-all duration-300"
              style={{
                width: scene === s ? '24px' : '6px',
                height: '6px',
                background: scene === s ? '#ff6987' : 'rgba(255,105,135,0.3)',
              }}
            />
          ))}
        </div>
      )}

      <AnimatePresence mode="wait">
        <motion.div
          key={scene}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          {renderScene()}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
