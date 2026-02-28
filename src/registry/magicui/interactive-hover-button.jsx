import { motion } from "framer-motion"

export function InteractiveHoverButton({ children = "Hover Me", className = "" }) {
  return (
    <motion.button
      whileHover={{ scale: 1.06, y: -3 }}
      whileTap={{ scale: 0.98 }}
      className={
        "inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-white focus:outline-none focus-visible:ring-2 " +
        className
      }
      style={{
        background: "linear-gradient(90deg,#ff3ec6 0%,#9b5cff 35%,#2563eb 65%,#3ee7ff 100%)",
        boxShadow: "0 6px 20px rgba(60,60,120,0.45), 0 0 18px rgba(155,92,255,0.35)",
        border: "1px solid rgba(255,255,255,0.06)",
        WebkitBackdropFilter: "blur(4px)",
        backdropFilter: "blur(4px)",
      }}
    >
      {children}
    </motion.button>
  )
}

export default InteractiveHoverButton
