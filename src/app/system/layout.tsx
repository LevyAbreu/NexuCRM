'use client';

import Sidebar from '@/components/ui/sidebar';
import HeaderBar from '@/components/ui/header';

export default function NexuCRM({ children }: { children: React.ReactNode }) {

  return (
    <div className="flex text-white font-sans">
      <Sidebar />
      <div className="flex-1 ml-16 flex flex-col">
        <HeaderBar />
        <main className="p-8">
          {children}
        </main>
      </div>
    </div>
  );
}