
import { Menu, Sparkles, Circle } from "lucide-react";

export default function ChatHeader({ onToggleSidebar }) {
  return (
    <header className="flex h-[72px] shrink-0 items-center justify-between
    border-b border-white/[0.06] bg-[#0B0A10]/90 px-5 backdrop-blur-xl md:px-8">

      <div className="flex items-center gap-3">
        <button
          onClick={onToggleSidebar}
          className="rounded-lg p-2 text-gray-400 transition hover:bg-white/10 hover:text-white"
          title="Toggle sidebar"
        >
          <Menu size={20} />
        </button>

        <div>
          <h2 className="text-sm font-semibold text-white">New Conversation</h2>
          <p className="mt-0.5 text-xs text-gray-500">Your personal AI space</p>
        </div>
      </div>

      <div className="flex items-center gap-2 rounded-full border border-emerald-500/20
      bg-emerald-500/[0.07] px-3 py-2">
        <Circle size={7} className="fill-emerald-400 text-emerald-400" />
        <span className="text-xs font-medium text-emerald-400">Local AI</span>
        <Sparkles size={14} className="text-emerald-400" />
      </div>
    </header>
  );
}
