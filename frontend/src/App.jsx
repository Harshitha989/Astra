
import { useState } from "react";
import { Menu } from "lucide-react";

import Sidebar from "./components/Sidebar";
import ChatHeader from "./components/ChatHeader";
import ChatWindow from "./components/ChatWindow";
import { getAIResponse } from "./services/aiService";

function createChat() {
  return {
    id: crypto.randomUUID(),
    title: "New Conversation",
    messages: [],
  };
}

export default function App() {
  const [chats, setChats] = useState([]);
  const [activeChatId, setActiveChatId] = useState(null);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const activeChat = chats.find((chat) => chat.id === activeChatId);
  const messages = activeChat?.messages || [];

  function handleNewChat() {
    const newChat = createChat();

    setChats((previous) => [newChat, ...previous]);
    setActiveChatId(newChat.id);
    setInput("");
  }

  function handleSelectChat(id) {
    setActiveChatId(id);
    setInput("");
  }

  async function handleSend() {
    const question = input.trim();

    if (!question || isLoading) return;

    let chatId = activeChatId;

    if (!chatId) {
      const newChat = createChat();
      chatId = newChat.id;
      setChats((previous) => [newChat, ...previous]);
      setActiveChatId(chatId);
    }

    const userMessage = {
      id: crypto.randomUUID(),
      role: "user",
      content: question,
    };

    const updatedMessages = [...messages, userMessage];

    setChats((previous) =>
      previous.map((chat) =>
        chat.id === chatId
          ? {
              ...chat,
              title:
                chat.messages.length === 0
                  ? question.slice(0, 32) +
                    (question.length > 32 ? "..." : "")
                  : chat.title,
              messages: updatedMessages,
            }
          : chat
      )
    );

    setInput("");
    setIsLoading(true);

    try {
      const answer = await getAIResponse(updatedMessages);

      const assistantMessage = {
        id: crypto.randomUUID(),
        role: "assistant",
        content: answer,
      };

      setChats((previous) =>
        previous.map((chat) =>
          chat.id === chatId
            ? {
                ...chat,
                messages: [...chat.messages, assistantMessage],
              }
            : chat
        )
      );
    } catch (error) {
      console.error("ASTRA error:", error);

      const errorMessage = {
        id: crypto.randomUUID(),
        role: "assistant",
        content:
          "I'm unable to connect to the local AI server. Please check that llama-server is running on port 8080 and try again.",
      };

      setChats((previous) =>
        previous.map((chat) =>
          chat.id === chatId
            ? {
                ...chat,
                messages: [...chat.messages, errorMessage],
              }
            : chat
        )
      );
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="flex h-screen w-full overflow-hidden bg-[#0B0A10] text-white">
      <Sidebar
        chats={chats}
        activeChatId={activeChatId}
        onNewChat={handleNewChat}
        onSelectChat={handleSelectChat}
        collapsed={sidebarCollapsed}
        onToggle={() => setSidebarCollapsed((value) => !value)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <ChatHeader
          onToggleSidebar={() =>
            setSidebarCollapsed((value) => !value)
          }
        />

        <ChatWindow
          messages={messages}
          input={input}
          setInput={setInput}
          onSend={handleSend}
          isLoading={isLoading}
        />
      </div>
    </div>
  );
}
