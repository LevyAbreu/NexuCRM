import { Send, Smile } from 'lucide-react';
import { useState } from 'react';

export default function InputChat() {
  const [newMessage, setNewMessage] = useState('');
  
  return(
    <footer className="p-6 bg-white/[0.01] border-t border-halli-border">
        <div className="bg-white/5 border border-white/10 rounded-2xl p-2 flex items-center gap-2 focus-within:border-brand-blue transition-all">
            <button className="p-2 text-gray-500 hover:text-white transition-colors">
                <Smile size={22} />
            </button>
            <input 
                type="text" 
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                placeholder="Digite sua mensagem aqui..."
                className="flex-1 bg-transparent border-none text-sm text-white focus:outline-none px-2"
            />
            <button 
                className="bg-brand-blue text-white p-2.5 rounded-xl hover:scale-105 active:scale-95 transition-all shadow-lg shadow-brand-blue/20"
                onClick={() => {
                setNewMessage('');
                }}
            >
                <Send size={18} />
            </button>
        </div>
    </footer>
  )
}