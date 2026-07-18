import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import IntroSequence from './components/IntroSequence.jsx'
import WaitlistForm from './components/WaitlistForm.jsx'
import SuccessMessage from './components/SuccessMessage.jsx'
import './App.css'

function App() {
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  return (
    <main className="app">
      <AnimatePresence mode="wait">
        {!isSuccess && (
          <motion.div
            key="intro"
            exit={{ opacity: 0, filter: 'blur(6px)', y: -20 }}
            transition={{ duration: 0.8, ease: 'easeInOut' }}
            style={{ width: '100%', height: '100%' }}
          >
            <IntroSequence onComplete={() => setIsFormOpen(true)} />
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isFormOpen && !isSuccess && (
          <motion.div
            className="glass-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsFormOpen(false)}
          >
            <motion.div
              className="glass-modal-content"
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                className="close-button" 
                onClick={() => setIsFormOpen(false)}
                aria-label="Close"
              >
                &times;
              </button>
              <WaitlistForm onSuccess={() => {
                setIsFormOpen(false)
                setIsSuccess(true)
              }} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        {isSuccess && (
          <motion.div
            key="success"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeInOut' }}
          >
            <SuccessMessage />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  )
}

export default App
