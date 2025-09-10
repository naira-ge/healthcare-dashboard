/**
 * DashboardLayout Component
 * Main layout wrapper for the healthcare dashboard
 */

'use client';

import React from 'react';
import { cn } from '@/design-system/components/utils';
import { Header } from './Header';
import { Sidebar } from './Sidebar';
import { Footer } from './Footer';
import { GlobalSearchProvider } from '@/context/GlobalSearchContext';
import { useAppStore } from '@/stores/appStore';

interface DashboardLayoutProps {
  readonly children: React.ReactNode;
  readonly className?: string;
}

export function DashboardLayout({ children, className }: DashboardLayoutProps) {
  const sidebarOpen = useAppStore((state) => state.sidebarOpen);

  return (
    <GlobalSearchProvider>
      <div className='h-screen bg-neutral-50 flex flex-col overflow-hidden'>
        {/* Header */}
        <Header />

        <div className='flex flex-1 overflow-hidden'>
          {/* Sidebar */}
          <Sidebar />

          {/* Main Content */}
          <main
            className={cn(
              'flex-1 transition-all duration-300 ease-in-out flex flex-col overflow-hidden',
              sidebarOpen ? 'lg:ml-64' : 'lg:ml-16',
              'ml-0', // Always full width on mobile
              className
            )}
          >
            {/* Scrollable Content Area */}
            <div className='flex-1 overflow-y-auto'>
              <div className='container mx-auto px-4 py-6 lg:px-8 min-h-full flex flex-col'>
                {/* Main content that can grow */}
                <div className='flex-1'>{children}</div>

                {/* Footer - Part 2 Requirement */}
                <Footer />
              </div>
            </div>
          </main>
        </div>

        {/* Mobile sidebar overlay */}
        {sidebarOpen && (
          <button
            className='fixed inset-0 z-20 bg-black bg-opacity-50 lg:hidden'
            onClick={() => useAppStore.getState().setSidebarOpen(false)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ')
                useAppStore.getState().setSidebarOpen(false);
            }}
            type='button'
          />
        )}
      </div>
    </GlobalSearchProvider>
  );
}
