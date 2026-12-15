
import { ArrowUp, Sparkles } from "lucide-react";

export default function MessageInput({
  value,
  onChange,
  onSend,
  isLoading,
}) {
  function handleSubmit(event) {
    event.preventDefault();
    onSend();
  }

  return (
    <div className="w-full">
      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-white/10 bg-[#171521]
        p-3 shadow-xl shadow-black/20 transition
        focus-within:border-violet-500/50 focus-within:shadow-purple-900/10"
      >
        <textarea
          value={value}
          onChange={(event) => onChange(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter" && !event.shiftKey) {
              event.preventDefault();
              handleSubmit(event);
            }
          }}
          placeholder="Message ASTRA..."
          rows={2}
          disabled={isLoading}
          className="max-h-40 min-h-14 w-full resize-none bg-transparent
          px-2 py-2 text-sm text-white outline-none placeholder:text-gray-500
          disabled:opacity-50"
        />

        <div className="flex items-center justify-between px-1 pt-2">
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <Sparkles size={15} className="text-violet-400" />
            <span>Powered by local AI</span>
          </div>

          <button
            type="submit"
            disabled={!value.trim() || isLoading}
            className="flex h-9 w-9 items-center justify-center rounded-xl
            bg-gradient-to-br from-violet-500 to-purple-700 text-white
            transition hover:scale-105 hover:brightness-110
            disabled:cursor-not-allowed disabled:opacity-40"
            title="Send message"
          >
            <ArrowUp size={19} />
          </button>
        </div>
      </form>

      <p className="mt-3 text-center text-[10px] text-gray-600">
        ASTRA runs locally on your computer. Responses may not always be accurate.
      </p>
    </div>
  );
}
