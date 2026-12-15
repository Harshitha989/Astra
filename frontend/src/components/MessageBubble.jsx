
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { motion } from "framer-motion";
import { Sparkles, User } from "lucide-react";

export default function MessageBubble({ message }) {
  const isUser = message.role === "user";

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className={`flex w-full gap-3 md:gap-4 ${
        isUser ? "justify-end" : "justify-start"
      }`}
    >
      {!isUser && (
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl
        bg-gradient-to-br from-violet-400 to-purple-700 text-white shadow-lg shadow-purple-900/30">
          <Sparkles size={18} />
        </div>
      )}

      <div className={`max-w-[85%] min-w-0 md:max-w-[75%] ${
        isUser
          ? "rounded-2xl rounded-br-sm bg-violet-600 px-4 py-3 text-white"
          : "pt-1 text-gray-200"
      }`}>
        <div className="mb-1 text-[10px] font-semibold uppercase tracking-wider opacity-60">
          {isUser ? "You" : "ASTRA"}
        </div>

        <div className="break-words text-sm leading-7">
          {isUser ? (
            <p className="whitespace-pre-wrap">{message.content}</p>
          ) : (
            <div className="markdown-content">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>
                {message.content}
              </ReactMarkdown>
            </div>
          )}
        </div>
      </div>

      {isUser && (
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl
        bg-white/10 text-gray-300">
          <User size={18} />
        </div>
      )}
    </motion.div>
  );
}
