
import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import MessageBubble from "./MessageBubble";
import TypingIndicator from "./TypingIndicator";
import MessageInput from "./MessageInput";

export default function ChatWindow({
  messages,
  input,
  setInput,
  onSend,
  isLoading,
}) {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  return (
    <main className="flex min-h-0 flex-1 flex-col overflow-hidden">
      <div className="flex-1 overflow-y-auto px-4 py-8 md:px-10">
        {messages.length === 0 ? (
          <div className="flex min-h-full flex-col items-center justify-center text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mb-6 flex h-20 w-20 items-center justify-center rounded-3xl
              bg-gradient-to-br from-violet-500/20 to-purple-800/20
              ring-1 ring-violet-400/20 shadow-2xl shadow-purple-900/20"
            >
              <Sparkles size={36} className="text-violet-300" />
            </motion.div>

            <h1 className="text-3xl font-semibold tracking-tight text-white md:text-4xl">
              What can I help you with?
            </h1>

            <p className="mt-3 max-w-md text-sm leading-6 text-gray-500">
              Ask ASTRA anything. Your personal AI assistant is ready to help.
            </p>
          </div>
        ) : (
          <div className="mx-auto flex w-full max-w-3xl flex-col gap-8">
            {messages.map((message) => (
              <MessageBubble key={message.id} message={message} />
            ))}

            {isLoading && <TypingIndicator />}
            <div ref={bottomRef} />
          </div>
        )}
      </div>

      <div className="border-t border-white/[0.04] bg-[#0B0A10] px-4 pb-5 pt-4 md:px-8">
        <div className="mx-auto max-w-3xl">
          <MessageInput
            value={input}
            onChange={setInput}
            onSend={onSend}
            isLoading={isLoading}
          />
        </div>
      </div>
    </main>
  );
}
