'use client';

import Sidebar from '@/components/ui/sidebar';
import HeaderBar from '@/components/ui/header';

export default function NexuCRM({ children }: { children: React.ReactNode }) {
  return (
    // Certifique-se que o min-h-screen e bg-background estejam aqui
    <div className="flex text-white font-sans min-h-screen bg-background">
      <div className="hidden md:block">
        <Sidebar />
      </div>

      <div className="flex-1 flex flex-col md:ml-20">
        <div className="hidden md:block">
          <HeaderBar />
        </div>

        <main className="p-4 md:p-8 pb-24 md:pb-8">
          {children}
        </main>
      </div>

      <div className="md:hidden">
        <Sidebar />
      </div>
    </div>
  );
}