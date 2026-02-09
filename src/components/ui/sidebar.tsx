'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  Home, Users, BarChart3, MessageSquare,
} from 'lucide-react';

export default function Sidebar() {
  const pathname = usePathname();

  const menuOptions = [
    { name: "Dashboard", icon: <Home size={22} />, path: "/system" },
    { name: "Clientes", icon: <Users size={22} />, path: "/system/clients" },
    { name: "Estatísticas", icon: <BarChart3 size={22} />, path: "/system/statistcs" },
    { name: "Mensagens", icon: <MessageSquare size={22} />, path: "/system/chat" },
  ];

  return (
    <aside className="fixed left-0 top-0 h-full z-50 flex flex-col items-start py-6 bg-panel border-r border-white/5 transition-all duration-300 ease-in-out w-20 hover:w-64 group overflow-hidden">
      <div className="mb-10 px-6 flex items-center gap-4">
        <div className="min-w-[32px] w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center shrink-0">
          <div className="w-4 h-4 bg-white rounded-full" />
        </div>
        <span className="text-white font-bold text-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
          NexuCRM
        </span>
      </div>

      <nav className="flex-1 flex flex-col gap-4 w-full px-4">
        {menuOptions.map((item, idx) => {
          const isActive = pathname === item.path;
          
          return (
            <Link
              key={idx}
              href={item.path}
              className={`flex items-center gap-4 p-3 rounded-xl transition-all whitespace-nowrap ${
                isActive 
                ? 'text-blue-500 bg-blue-500/10' 
                : 'text-gray-500 hover:text-white hover:bg-white/5'
              }`}
            >
              <div className="shrink-0 min-w-[24px] flex justify-center">
                {item.icon}
              </div>
              <span className={`font-medium text-sm transition-opacity duration-300 ${
                isActive ? 'text-blue-500' : ''
              } opacity-0 group-hover:opacity-100`}>
                {item.name}
              </span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}