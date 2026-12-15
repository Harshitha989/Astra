
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

export default function TypingIndicator() {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-400 to-purple-700 text-white">
        <Sparkles size={18} />
      </div>

      <div className="flex items-center gap-1 rounded-xl bg-white/[0.05] px-4 py-3">
        {[0, 1, 2].map((item) => (
          <motion.span
            key={item}
            animate={{ y: [0, -5, 0], opacity: [0.4, 1, 0.4] }}
            transition={{
              duration: 0.7,
              repeat: Infinity,
              delay: item * 0.15,
            }}
            className="h-2 w-2 rounded-full bg-violet-400"
          />
        ))}
        <span className="ml-2 text-xs text-gray-400">
          ASTRA is thinking
        </span>
      </div>
    </div>
  );
}
