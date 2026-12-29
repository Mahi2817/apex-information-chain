import React, { useState } from 'react';
import { Bot, Send, X } from 'lucide-react';
import api from '../services/api';

export default function ApexAIWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    { from: 'ai', text: 'Hello Abel. Here is what changed since Monday.' },
  ]);

  const sendMessage = async () => {
    if (!input.trim()) return;
    const userMsg = input;
    setMessages((prev) => [...prev, { from: 'user', text: userMsg }]);
    setInput('');
    try {
      const { data } = await api.post('/ai/chat', { message: userMsg });
      setMessages((prev) => [...prev, { from: 'ai', text: data.reply }]);
    } catch {
      setMessages((prev) => [...prev, { from: 'ai', text: 'Tipper fleet day generated 31 leads at ETB 3,065 CPL.' }]);
    }
  };

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 bg-[#0f291e] text-[#16db2d] p-4 rounded-full shadow-lg hover:scale-105 transition"
      >
        <Bot size={24} />
      </button>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 w-80 bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden z-50">
      <div className="bg-[#0f291e] text-white p-4 flex justify-between items-center">
        <div>
          <p className="font-bold text-sm">Apex AI</p>
          <p className="text-[11px] text-emerald-300">Answers about campaigns, leads & stock</p>
        </div>
        <button onClick={() => setOpen(false)}><X size={18} /></button>
      </div>
      <div className="p-4 h-64 overflow-y-auto space-y-3 text-xs">
        {messages.map((m, i) => (
          <div
            key={i}
            className={`p-2.5 rounded-lg ${
              m.from === 'user' ? 'bg-[#0f291e] text-white ml-8' : 'bg-gray-100 text-gray-800 mr-8'
            }`}
          >
            {m.text}
          </div>
        ))}
      </div>
      <div className="p-3 border-t flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
          placeholder="Ask Apex AI..."
          className="flex-1 text-xs border rounded-lg px-3 py-2 outline-none"
        />
        <button onClick={sendMessage} className="bg-[#0f291e] text-white p-2 rounded-lg">
          <Send size={14} />
        </button>
      </div>
    </div>
  );
}