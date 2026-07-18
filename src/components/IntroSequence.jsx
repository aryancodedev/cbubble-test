import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

function Typewriter({ text, speed = 25 }) {
  const [displayedText, setDisplayedText] = useState('')
  const [isDone, setIsDone] = useState(false)

  useEffect(() => {
    setDisplayedText('')
    setIsDone(false)
    if (!text) return

    let currentText = ''
    let i = 0
    const interval = setInterval(() => {
      if (i < text.length) {
        currentText += text.charAt(i)
        setDisplayedText(currentText)
        i++
      } else {
        setIsDone(true)
        clearInterval(interval)
      }
    }, speed)

    return () => clearInterval(interval)
  }, [text, speed])

  return (
    <span>
      {displayedText}
      <motion.span
        initial={{ opacity: 1 }}
        animate={isDone ? { opacity: 0 } : { opacity: [1, 0, 1] }}
        transition={{
          repeat: isDone ? 0 : Infinity,
          duration: 0.8,
          ease: 'linear'
        }}
        style={{ display: 'inline-block', marginLeft: '2px', fontWeight: 'bold' }}
      >
        |
      </motion.span>
    </span>
  )
}

const scenes = [
  {
    id: 'scene-1',
    title: 'Homegrown',
    subtitle:
      '"Homegrown" describes something that is grown, produced, or developed locally rather than imported.',
    hold: 2400,
  },
  {
    id: 'scene-2',
    title: 'From the House of',
    subtitle:
      'The very own middle class of India and their unsung dream.',
    hold: 2400,
  },
]

const sceneVariants = {
  initial: {
    opacity: 0,
    y: 15,
    filter: 'blur(4px)',
    scale: 0.98,
  },
  animate: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    scale: 1,
    transition: {
      duration: 0.9,
      ease: [0.25, 0.1, 0.25, 1],
      staggerChildren: 0.15,
    },
  },
  exit: {
    opacity: 0,
    y: -15,
    filter: 'blur(4px)',
    transition: {
      duration: 0.8,
      ease: [0.25, 0.1, 0.25, 1],
    },
  },
}

const childVariants = {
  initial: { opacity: 0, y: 10 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.25, 0.1, 0.25, 1] },
  },
}

const logoContainerVariants = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.08,
    },
  },
}

const letterVariants = {
  initial: { opacity: 0, y: 30, filter: 'blur(4px)' },
  animate: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] },
  },
}

export default function IntroSequence({ onComplete }) {
  const [currentScene, setCurrentScene] = useState(0)
  const [showLogo, setShowLogo] = useState(false)
  const [showTagline, setShowTagline] = useState(false)
  const [showButton, setShowButton] = useState(false)

  useEffect(() => {
    if (currentScene < scenes.length) {
      // Hold scene, then advance
      const entranceDuration = 900
      const holdDuration = scenes[currentScene].hold
      const timer = setTimeout(() => {
        setCurrentScene((prev) => prev + 1)
      }, entranceDuration + holdDuration)
      return () => clearTimeout(timer)
    } else {
      // Show logo scene
      const logoTimer = setTimeout(() => setShowLogo(true), 300)
      return () => clearTimeout(logoTimer)
    }
  }, [currentScene])

  useEffect(() => {
    if (showLogo) {
      const taglineTimer = setTimeout(() => setShowTagline(true), 600)
      return () => clearTimeout(taglineTimer)
    }
  }, [showLogo])

  useEffect(() => {
    if (showTagline) {
      const btnTimer = setTimeout(() => setShowButton(true), 1200)
      return () => clearTimeout(btnTimer)
    }
  }, [showTagline])

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        position: 'relative',
      }}
    >
      <AnimatePresence mode="wait">
        {currentScene < scenes.length && (
          <motion.div
            key={scenes[currentScene].id}
            className="intro-scene"
            variants={sceneVariants}
            initial="initial"
            animate="animate"
            exit="exit"
          >
            <div className="intro-content-wrapper">
              <motion.h1 className="intro-title" variants={childVariants}>
                {scenes[currentScene].title}
              </motion.h1>
              <motion.p className="intro-subtitle" variants={childVariants}>
                <Typewriter text={scenes[currentScene].subtitle} speed={25} />
              </motion.p>
            </div>
          </motion.div>
        )}

        {currentScene >= scenes.length && (
          <motion.div
            key="scene-logo"
            className="intro-scene"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            <div className="intro-content-wrapper">
              {showLogo && (
                <motion.h1
                  className="logo-text"
                  variants={logoContainerVariants}
                  initial="initial"
                  animate="animate"
                >
                  {"cbubble".split("").map((char, index) => (
                    <motion.span
                      key={index}
                      variants={letterVariants}
                      whileHover={{
                        scale: 1.25,
                        color: '#fdbafc'
                      }}
                      transition={{ type: 'spring', stiffness: 450, damping: 8 }}
                      style={{ display: 'inline-block', cursor: 'pointer' }}
                    >
                      {char}
                    </motion.span>
                  ))}
                </motion.h1>
              )}
              {showTagline && (
                <motion.p
                  className="logo-tagline"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.8,
                    ease: [0.25, 0.1, 0.25, 1],
                  }}
                >
                  Coming Soon<span className="dot">.</span><span className="dot">.</span><span className="dot">.</span><span className="dot">.</span> To Your Homes
                </motion.p>
              )}
              {showButton && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.6 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ type: 'spring', stiffness: 100, damping: 15 }}
                  className="organic-bubble-trigger"
                  onClick={onComplete}
                  whileHover={{ scale: 1.1, y: -5 }}
                  whileTap={{ scale: 0.9, rotate: [0, -5, 5, 0] }}
                >
                  <div className="bubble-inner">
                    <span>join</span>
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
