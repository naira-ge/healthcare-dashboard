/**
 * Header Component
 * Modern healthcare dashboard header with enhanced navigation
 */

'use client';

import React from 'react';
import { Menu, User, Settings, ChevronDown } from 'lucide-react';
import { Button } from '@/design-system/components/forms/Button';
import { GlobalSearchInput } from '@/components/search/GlobalSearchInput';
import { useAppStore } from '@/stores/appStore';

export function Header() {
  const { sidebarOpen, setSidebarOpen } = useAppStore();
  const [showUserMenu, setShowUserMenu] = React.useState(false);
  const [currentTime, setCurrentTime] = React.useState(new Date());

  // Update time every minute
  React.useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <header className='sticky top-0 z-30 border-b border-neutral-200 shadow-sm backdrop-blur-sm bg-white/95'>
      <div className='flex items-center justify-between h-14 px-4 sm:px-6 lg:px-8'>
        {/* Left side - Logo, menu toggle, and greeting */}
        <div className='flex items-center gap-3 sm:gap-4'>
          <Button
            variant='ghost'
            size='icon'
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className='lg:hidden h-10 w-10 bg-neutral-100 hover:bg-neutral-200 text-neutral-800 hover:text-neutral-900 border border-neutral-200 hover:border-neutral-300'
            aria-label='Toggle sidebar'
          >
            <Menu className='w-4 h-4' />
          </Button>

          <div className='flex items-center gap-2 sm:gap-3'>
            <div className='w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg sm:rounded-xl flex items-center justify-center shadow-md'>
              <span className='text-white font-bold text-sm sm:text-lg'>H</span>
            </div>
            <div className='hidden sm:block'>
              <h1 className='text-lg sm:text-xl font-bold text-neutral-900 tracking-tight'>
                HealthCare
              </h1>
              <p className='text-xs text-neutral-500 font-medium'>Dashboard</p>
            </div>
          </div>

          {/* Current time and date - hidden on small screens */}
          <div className='hidden xl:block pl-4 border-l border-neutral-200'>
            <div className='text-sm font-bold text-neutral-900'>
              {formatTime(currentTime)}
            </div>
            <div className='text-xs text-neutral-500 font-medium'>
              {formatDate(currentTime)}
            </div>
          </div>
        </div>

        {/* Center - Enhanced Global Search */}
        <div className='hidden md:flex flex-1 max-w-xl lg:max-w-2xl mx-4 lg:mx-8'>
          <div className='relative w-full'>
            <GlobalSearchInput
              placeholder='Search patients, appointments...'
              className='w-full h-10 lg:h-11 bg-white border-2 border-neutral-200 focus:bg-white focus:border-blue-400 focus:ring-2 focus:ring-blue-100 font-semibold text-neutral-900 placeholder:text-neutral-500 placeholder:font-normal rounded-lg lg:rounded-xl shadow-sm hover:shadow-md transition-all duration-300'
              size='md'
            />
            <div className='absolute right-3 lg:right-4 top-1/2 -translate-y-1/2 hidden xl:flex items-center gap-1 text-xs text-neutral-400 font-medium'>
              <kbd className='px-1.5 py-0.5 bg-neutral-100 border border-neutral-200 rounded text-xs font-semibold'>
                ⌘
              </kbd>
              <kbd className='px-1.5 py-0.5 bg-neutral-100 border border-neutral-200 rounded text-xs font-semibold'>
                K
              </kbd>
            </div>
          </div>
        </div>

        {/* Right side - User menu */}
        <div className='flex items-center gap-2'>
          {/* Enhanced User menu */}
          <div className='relative'>
            <Button
              variant='ghost'
              onClick={() => setShowUserMenu(!showUserMenu)}
              className='flex items-center gap-2 sm:gap-3 px-2 sm:px-3 py-2 hover:bg-neutral-100 transition-colors rounded-lg'
            >
              <div className='w-8 h-8 sm:w-9 sm:h-9 bg-gradient-to-br from-blue-100 to-blue-200 rounded-full flex items-center justify-center'>
                <User className='h-4 w-4 sm:h-5 sm:w-5 text-blue-600' />
              </div>
              <div className='hidden md:block text-left'>
                <div className='text-sm font-bold text-neutral-900'>
                  Dr. Abraham Smith
                </div>
                <div className='text-xs text-neutral-500 font-medium'>
                  Therapist • Online
                </div>
              </div>
              <ChevronDown
                className={
                  showUserMenu
                    ? 'h-3 w-3 sm:h-4 sm:w-4 text-neutral-400 transition-transform duration-200 rotate-180'
                    : 'h-3 w-3 sm:h-4 sm:w-4 text-neutral-400 transition-transform duration-200'
                }
              />
            </Button>

            {/* Enhanced User dropdown menu */}
            {showUserMenu && (
              <div className='absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-lg border border-neutral-200 py-2 backdrop-blur-sm'>
                <div className='px-4 py-3 border-b border-neutral-100'>
                  <div className='text-sm font-bold text-neutral-900'>
                    Dr. Abraham Smith
                  </div>
                  <div className='text-xs text-neutral-500 font-medium'>
                    abraham.smith@healthcare.com
                  </div>
                </div>
                <a
                  href='#'
                  className='flex items-center gap-3 px-4 py-2.5 text-sm font-medium text-neutral-700 hover:bg-neutral-50 transition-colors'
                >
                  <User className='h-4 w-4' />
                  My Profile
                </a>
                <a
                  href='#'
                  className='flex items-center gap-3 px-4 py-2.5 text-sm font-medium text-neutral-700 hover:bg-neutral-50 transition-colors'
                >
                  <Settings className='h-4 w-4' />
                  Account Settings
                </a>
                <hr className='my-2 border-neutral-100' />
                <a
                  href='#'
                  className='flex items-center gap-3 px-4 py-2.5 text-sm font-medium text-red-600 hover:bg-red-50 transition-colors'
                >
                  <svg
                    className='h-4 w-4'
                    fill='none'
                    stroke='currentColor'
                    viewBox='0 0 24 24'
                  >
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      strokeWidth={2}
                      d='M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1'
                    />
                  </svg>
                  Sign Out
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
