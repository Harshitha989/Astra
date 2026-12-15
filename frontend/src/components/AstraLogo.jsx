
import { motion } from "framer-motion";

export default function AstraLogo() {
  return (
    <div className="flex items-center gap-3">
      <motion.div
        whileHover={{ rotate: 15, scale: 1.08 }}
        className="flex h-11 w-11 items-center justify-center rounded-2xl
        bg-gradient-to-br from-violet-400 to-purple-700
        shadow-lg shadow-purple-900/40"
      >
        <svg
          viewBox="0 0 40 40"
          className="h-7 w-7"
          fill="none"
          stroke="white"
          strokeWidth="1.8"
        >
          <circle cx="20" cy="20" r="13" opacity=".8" />
          <ellipse cx="20" cy="20" rx="7" ry="13" transform="rotate(45 20 20)" />
          <path d="M20 3v7M20 30v7M3 20h7M30 20h7" />
          <circle cx="20" cy="20" r="2.5" fill="white" />
        </svg>
      </motion.div>

      <div>
        <h1 className="text-xl font-bold tracking-[0.18em] text-white">
          ASTRA
        </h1>
        <p className="text-[10px] tracking-[0.2em] text-violet-300">
          OFFLINE AI ASSISTANT
        </p>
      </div>
    </div>
  );
}
