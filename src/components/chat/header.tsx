import { Chat, ChatMock } from '@/utils/mockData';
import { MoreVertical } from 'lucide-react';
import { useState } from 'react';

export default function ChatHeader() {
  const [selectedChat] = useState<Chat>(ChatMock[0]);
  
  return(
    <header className="px-8 py-4 border-b border-halli-border flex justify-between items-center bg-white/[0.01]">
      <div className="flex items-center gap-4">
        <img src={selectedChat.avatar} className="w-10 h-10 rounded-full border border-white/10" alt="" />
        <div>
          <h3 className="text-sm font-bold text-white">{selectedChat.name}</h3>
          <p className="text-[10px] text-brand-green font-bold uppercase tracking-widest">
            {selectedChat.online ? 'Online agora' : 'Offline'}
          </p>
        </div>
      </div>
      <div className="flex items-center gap-4 text-gray-500">
        <MoreVertical size={20} className="hover:text-white cursor-pointer transition-colors" />
      </div>
    </header>
  )
}