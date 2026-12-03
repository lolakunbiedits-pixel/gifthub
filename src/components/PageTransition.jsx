import { motion } from 'framer-motion'
import { reducedMotion } from '../lib/env.js'

const ease = [0.76, 0, 0.24, 1]

// Curtain closes (0.35s), page swaps, curtain opens (0.45s): 800ms in total
export default function PageTransition({ children }) {
  const calm = reducedMotion()
  return (
    <motion.div initial="enter" animate="show" exit="leave">
      <motion.div
        variants={
          calm
            ? { enter: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.2 } }, leave: { opacity: 0, transition: { duration: 0.15 } } }
            : { enter: { opacity: 0, y: 60 }, show: { opacity: 1, y: 0, transition: { duration: 0.45, ease } }, leave: { opacity: 1, transition: { duration: 0.35 } } }
        }
      >
        {children}
      </motion.div>
      {!calm && (
        <motion.div
          className="curtain"
          aria-hidden="true"
          variants={{
            enter: { scaleY: 1, originY: 0 },
            show: { scaleY: 0, originY: 0, transition: { duration: 0.45, ease } },
            leave: { scaleY: 1, originY: 1, transition: { duration: 0.35, ease } },
          }}
        />
      )}
    </motion.div>
  )
}
