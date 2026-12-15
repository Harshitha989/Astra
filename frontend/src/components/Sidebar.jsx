
import { motion } from "framer-motion";
import { Plus, MessageSquare, PanelLeftClose } from "lucide-react";
import AstraLogo from "./AstraLogo";

export default function Sidebar({
  chats,
  activeChatId,
  onNewChat,
  onSelectChat,
  collapsed,
  onToggle,
}) {
  return (
    <motion.aside
      animate={{ width: collapsed ? 76 : 270 }}
      className="relative flex h-full shrink-0 flex-col border-r border-white/[0.06]
      bg-[#111019] p-4"
    >
      <div className="flex items-center justify-between">
        {!collapsed && <AstraLogo />}
        <button
          onClick={onToggle}
          className="rounded-lg p-2 text-gray-400 transition hover:bg-white/10 hover:text-white"
          title="Toggle sidebar"
        >
          <PanelLeftClose size={19} />
        </button>
      </div>

      <button
        onClick={onNewChat}
        className="mt-10 flex items-center justify-center gap-3 rounded-xl
        bg-gradient-to-r from-violet-600 to-purple-600 px-4 py-3
        text-sm font-semibold text-white shadow-lg shadow-purple-900/20
        transition hover:brightness-110 active:scale-[0.98]"
      >
        <Plus size={19} />
        {!collapsed && "New Chat"}
      </button>

      {!collapsed && (
        <>
          <p className="mb-3 mt-9 px-2 text-[10px] font-semibold tracking-[0.2em] text-gray-500">
            RECENT CHATS
          </p>

          <div className="flex-1 space-y-2 overflow-y-auto">
            {chats.map((chat) => (
              <button
                key={chat.id}
                onClick={() => onSelectChat(chat.id)}
                className={`flex w-full items-center gap-3 rounded-xl px-3 py-3
                text-left text-sm transition ${
                  activeChatId === chat.id
                    ? "bg-violet-500/15 text-violet-200"
                    : "text-gray-400 hover:bg-white/[0.05] hover:text-white"
                }`}
              >
                <MessageSquare size={17} className="shrink-0" />
                <span className="truncate">{chat.title}</span>
              </button>
            ))}
          </div>
        </>
      )}

      <div className="mt-auto border-t border-white/[0.06] pt-4">
        {!collapsed && (
          <div className="flex items-center gap-3 rounded-xl bg-white/[0.04] p-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-violet-500/20 text-violet-300">
              AI
            </div>
            <div>
              <p className="text-sm font-medium text-white">ASTRA AI</p>
              <p className="text-xs text-gray-500">Local assistant</p>
            </div>
          </div>
        )}
      </div>
    </motion.aside>
  );
}
