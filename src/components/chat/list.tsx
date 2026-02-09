import { Chat, ChatMock } from '@/utils/mockData';
import { useState } from 'react';
import Searchbox from '../searchbox';

export default function ListChat() {
    const [selectedChat, setSelectedChat] = useState<Chat>(ChatMock[0]);
  
  
  return(
    <aside className="w-80 border-r border-halli-border flex flex-col bg-white/[0.02]">
        <div className="p-6">
            <h1 className="text-xl font-black text-white uppercase mb-4 tracking-tighter">Mensagens</h1>
            <Searchbox/>
        </div>
        <div className="flex-1 overflow-y-auto">
            {ChatMock.map((chat) => (
                <div 
                    key={chat.id}
                    onClick={() => setSelectedChat(chat)}
                    className={`flex items-center gap-4 px-6 py-4 cursor-pointer transition-all border-l-4 ${
                        selectedChat.id === chat.id 
                        ? 'bg-brand-blue/10 border-brand-blue' 
                        : 'border-transparent hover:bg-white/5'
                    }`}
                >
                    <div className="relative shrink-0">
                        <img src={chat.avatar} className="w-12 h-12 rounded-full border border-white/10" alt={chat.name} />
                        {chat.online && <div className="absolute bottom-0 right-0 w-3 h-3 bg-brand-green rounded-full border-2 border-panel" />}
                    </div>
                    <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-baseline">
                            <h3 className="text-sm font-bold text-white truncate">{chat.name}</h3>
                            <span className="text-[10px] text-gray-500 font-medium">{chat.time}</span>
                        </div>
                        <p className="text-xs text-gray-500 truncate mt-0.5">{chat.lastMessage}</p>
                    </div>
                    {chat.unread && (
                        <span className="bg-brand-blue text-[10px] font-black text-white px-1.5 py-0.5 rounded-full">
                            {chat.unread}
                        </span>
                    )}
                </div>
            ))}
        </div>
    </aside>

    )
}