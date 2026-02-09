'use client';

import NextLink from 'next/link';
import { 
  Mail, Bell, ChevronDown, User, Settings, LogOut
} from 'lucide-react';
import { User as UserMock } from '@/utils/mockData'; 

export default function HeaderBar(){
  const currentUser = UserMock[0];


  return (
    <header className="h-16 bg-panel border-b border-halli-border flex items-center justify-between px-8 sticky top-0 z-40">
      <div className="flex items-center gap-4">
      </div>

      <div className="flex items-center gap-6">
        {/* Ícones de Notificação */}
        <div className="flex items-center gap-4">
          <NextLink
            href="/system/mail"
            className="relative cursor-pointer group p-2 hover:bg-white/5 rounded-full transition-all"
          >
            <Mail size={20} className="text-text-muted group-hover:text-white transition-colors" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-brand-blue rounded-full border border-panel" />
          </NextLink>

          <NextLink
            href="/system/notifications"
            className="relative cursor-pointer group p-2 hover:bg-white/5 rounded-full transition-all"
          >
            <Bell size={20} className="text-text-muted group-hover:text-white transition-colors" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border border-panel" />
          </NextLink>
        </div>
        
        {/* Menu de Usuário com Dropdown */}
        <div className="relative group h-16 flex items-center">
          <div className="flex items-center gap-3 pl-6 border-l border-halli-border cursor-pointer h-full transition-all group-hover:bg-white/5 px-4">
            <div className="relative">
              <img 
                src={`https://ui-avatars.com/api/?name=${currentUser.username}&background=1D2EC3&color=fff`} 
                className="w-8 h-8 rounded-full border border-white/20" 
                alt="Avatar" 
              />
              <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-brand-green rounded-full border-2 border-panel" />
            </div>
            <div className="text-right hidden sm:block">
              <p className="text-xs font-bold text-gray-300 group-hover:text-white transition-colors">
                {currentUser.username}
              </p>
              <p className="text-[10px] text-gray-500 font-medium">Administrador</p>
            </div>
            <ChevronDown size={14} className="text-text-muted group-hover:rotate-180 transition-transform duration-300" />
          </div>

          {/* LISTA DE OPÇÕES (DROPDOWN) */}
          <div className="absolute top-[calc(100%-4px)] right-0 w-48 bg-panel border border-halli-border rounded-xl shadow-2xl py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 translate-y-2 group-hover:translate-y-0">
            <div className="px-4 py-2 border-b border-halli-border mb-1">
              <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Minha Conta</p>
            </div>
            
            <NextLink href="/system/profile" className="w-full flex items-center gap-3 px-4 py-2 text-sm text-gray-300 hover:bg-white/5 hover:text-white transition-colors">
              <User size={16} className="text-brand-blue" />
              Perfil
            </NextLink>
            
            <NextLink href="/system/settings" className="w-full flex items-center gap-3 px-4 py-2 text-sm text-gray-300 hover:bg-white/5 hover:text-white transition-colors">
              <Settings size={16} className="text-gray-500" />
              Ajustes
            </NextLink>
            
            <div className="h-[1px] bg-halli-border my-1" />
            <NextLink
              href="/.."
              className="w-full flex items-center gap-3 px-4 py-2 text-sm text-red-400 hover:bg-red-500/10 transition-colors text-left"
            >
              <LogOut size={16} />
              Sair
            </NextLink>
          </div>
        </div>
      </div>
    </header>
  );
}