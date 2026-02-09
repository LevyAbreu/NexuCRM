'use client';

import { useState } from 'react';
import { ChatMock, Chat } from '@/utils/mockData';
import ChatHeader from '@/components/chat/header';
import InputChat from '@/components/chat/input';
import ListChat from '@/components/chat/list';

export default function ChatPage() {
  const [selectedChat] = useState<Chat>(ChatMock[0]);

  return (
    <main className="h-[calc(100vh-8rem)] p-4 lg:p-8 animate-in fade-in duration-500">
      <div className="bg-panel border border-halli-border rounded-[2.5rem] h-full flex overflow-hidden shadow-2xl">
        <ListChat/>
        <section className="flex-1 flex flex-col bg-panel">
          <ChatHeader/>

          <div className="flex-1 overflow-y-auto p-8 space-y-6 flex flex-col">
            {selectedChat.messages.map((msg) => (
              <div 
                key={msg.id}
                className={`max-w-[70%] px-4 py-3 rounded-2xl text-sm ${
                  msg.sender === 'me' 
                    ? 'bg-brand-blue text-white self-end rounded-tr-none shadow-lg shadow-brand-blue/20' 
                    : 'bg-white/5 text-gray-200 self-start rounded-tl-none border border-white/10'
                }`}
              >
                {msg.text}
                <p className={`text-[9px] mt-1 opacity-50 font-bold ${msg.sender === 'me' ? 'text-right' : 'text-left'}`}>
                  {msg.timestamp}
                </p>
              </div>
            ))}
          </div>
          <InputChat/>
        </section>

      </div>
    </main>
  );
}