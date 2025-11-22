"use client";

import { useState } from "react";
import { Bot, Send } from "lucide-react"; // icons

export default function AITutorPage() {
  const [messages, setMessages] = useState<any[]>([]);
  const [input, setInput] = useState<string>("");
  const [typing, setTyping] = useState<boolean>(false);

  const sendMessage = () => {
    if (!input.trim()) return;

    const userMessage = {
      sender: "user",
      text: input,
    };

    setMessages([...messages, userMessage]);
    setInput("");

    // Fake AI delay
    setTyping(true);

    setTimeout(() => {
      const botMessage = {
        sender: "bot",
        text: "This is a sample AI response. I can help you with studying, questions, explanations, and more!",
      };
      setMessages((prev) => [...prev, botMessage]);
      setTyping(false);
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6 text-black flex flex-col items-center">
      
      {/* Header */}
      <div className="flex items-center gap-3 mb-8 mt-4">
        <Bot className="w-10 h-10 text-purple-600" />
        <h1 className="text-3xl font-bold"> AI Tutor</h1>
      </div>

      {/* Chat Container */}
      <div className="bg-white w-full max-w-2xl rounded-2xl shadow-xl border p-6 flex flex-col gap-4">
        
        {/* Message List */}
        <div className="h-[450px] overflow-y-auto flex flex-col gap-4 pr-2">
          {messages.map((msg, index) => (
            <div
              key={index}
              className={`max-w-[80%] p-3 rounded-xl shadow-md ${
                msg.sender === "user"
                  ? "bg-blue-600 text-white self-end"
                  : "bg-gray-200 text-black self-start"
              }`}
            >
              {msg.text}
            </div>
          ))}

          {/* Typing animation */}
          {typing && (
            <div className="bg-gray-300 text-black px-4 py-2 rounded-xl w-fit shadow-md animate-pulse">
              ...
            </div>
          )}
        </div>

        {/* Input area */}
        <div className="flex items-center gap-3 mt-2">
          <input
            type="text"
            placeholder="Ask me anything..."
            className="flex-1 p-3 border rounded-xl text-black shadow-sm"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />

          <button
            onClick={sendMessage}
            className="bg-purple-600 p-3 rounded-xl text-white hover:bg-purple-700 transition shadow-md"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>

      </div>
    </div>
  );
}
