'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  Home, Users, BarChart3, User, Settings
} from 'lucide-react';

export default function Sidebar() {
  const pathname = usePathname();

  const menuOptions = [
    { name: "Dashboard", icon: <Home size={22} />, path: "/system" },
    { name: "Clientes", icon: <Users size={22} />, path: "/system/clients" },
    { name: "Stats", icon: <BarChart3 size={22} />, path: "/system/statistcs" },
    { name: "Perfil", icon: <User size={22} />, path: "/system/profile", mobileOnly: true },
    { name: "Ajustes", icon: <Settings size={22} />, path: "/system/settings", mobileOnly: true },
  ];

  return (
    <>
      {/* --- DESKTOP SIDEBAR --- */}
      <aside className="hidden md:flex fixed left-0 top-0 h-full z-50 flex-col items-start py-6 bg-panel border-r border-white/5 transition-all duration-300 ease-in-out w-20 hover:w-64 group overflow-hidden">
        <div className="mb-10 px-6 flex items-center gap-4">
          <div className="min-w-[32px] w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center shrink-0">
            <div className="w-2 h-2 bg-white rounded-full" />
          </div>
          <span className="text-white font-bold text-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
            HealthHub
          </span>
        </div>

        <nav className="flex-1 flex flex-col gap-4 w-full px-4">
          {menuOptions.filter(opt => !opt.mobileOnly).map((item, idx) => {
            const isActive = pathname === item.path;
            return (
              <Link key={idx} href={item.path} className={`flex items-center gap-4 p-3 rounded-xl transition-all ${isActive ? 'text-blue-500 bg-blue-500/10' : 'text-gray-500 hover:text-white hover:bg-white/5'}`}>
                <div className="shrink-0 flex justify-center">{item.icon}</div>
                <span className={`font-medium text-sm opacity-0 group-hover:opacity-100 transition-opacity`}>{item.name}</span>
              </Link>
            );
          })}
        </nav>
      </aside>

      {/* --- MOBILE BOTTOM NAV --- */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-panel/80 backdrop-blur-lg border-t border-white/5 px-6 py-3 z-50 flex justify-between items-center shadow-[0_-10px_25px_rgba(0,0,0,0.3)]">
        {menuOptions.map((item, idx) => {
          const isActive = pathname === item.path;
          return (
            <Link 
              key={idx} 
              href={item.path} 
              className={`flex flex-col items-center gap-1 transition-all ${isActive ? 'text-brand-blue scale-110' : 'text-gray-500'}`}
            >
              <div className={`${isActive ? 'bg-brand-blue/10 p-2 rounded-xl' : ''}`}>
                {item.icon}
              </div>
              <span className="text-[10px] font-bold uppercase tracking-tighter">
                {item.name}
              </span>
            </Link>
          );
        })}
      </nav>
    </>
  );
}