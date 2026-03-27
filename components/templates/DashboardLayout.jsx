'use client';
import { useState } from 'react';
import Sidebar from '../organisms/Sidebar';
import TopBar from '../organisms/TopBar';

export default function DashboardLayout({ children }) {
  const [activeItem, setActiveItem] = useState('knowledgeBase');

  return (
    <div className="flex flex-col h-screen bg-surface-muted">
      {/* Top Bar - Full width at the top */}
      <div className="sticky top-0 z-20 bg-white">
        <TopBar />
      </div>
      
      {/* Main Area - Sidebar and Content below TopBar */}
      <div className="flex flex-1 min-h-0 overflow-hidden">
        {/* Sidebar */}
        <Sidebar activeItem={activeItem} onItemClick={setActiveItem} />
        
        {/* Content Area */}
        <main className="flex-1 overflow-y-auto">
          <div className="p-6 md:p-8 max-w-[1400px] mx-auto w-full">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}