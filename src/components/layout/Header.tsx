/**
 * Header Component
 * Modern healthcare dashboard header with enhanced navigation
 */

'use client';

import React from 'react';
import {
  Menu,
  Search,
  Bell,
  User,
  Settings,
  Calendar,
  ChevronDown
} from 'lucide-react';
import { Button } from '@/design-system/components/forms/Button';
import { Badge } from '@/design-system/components/data-display/Badge';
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
      <div className='flex items-center justify-between h-16 px-6 lg:px-8'>
        {/* Left side - Logo, menu toggle, and greeting */}
        <div className='flex items-center gap-6'>
          <Button
            variant='ghost'
            size='icon'
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className='lg:hidden hover:bg-neutral-100'
            aria-label='Toggle sidebar'
          >
            <Menu className='h-5 w-5 text-neutral-700' />
          </Button>

          <div className='flex items-center gap-3'>
            <div className='w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-md'>
              <span className='text-white font-bold text-lg'>H</span>
            </div>
            <div className='hidden sm:block'>
              <h1 className='text-xl font-bold text-neutral-900 tracking-tight'>
                HealthCare
              </h1>
              <p className='text-xs text-neutral-500 font-medium'>Dashboard</p>
            </div>
          </div>

          {/* Current time and date */}
          <div className='hidden lg:block pl-4 border-l border-neutral-200'>
            <div className='text-sm font-bold text-neutral-900'>
              {formatTime(currentTime)}
            </div>
            <div className='text-xs text-neutral-500 font-medium'>
              {formatDate(currentTime)}
            </div>
          </div>
        </div>

        {/* Center - Enhanced Global Search */}
        <div className='hidden md:flex flex-1 max-w-2xl mx-8'>
          <div className='relative w-full'>
            <GlobalSearchInput
              placeholder='Search patients, appointments...'
              className='w-full h-11 bg-white border-2 border-neutral-200 focus:bg-white focus:border-blue-400 focus:ring-2 focus:ring-blue-100 font-semibold text-neutral-900 placeholder:text-neutral-500 placeholder:font-normal rounded-xl shadow-sm hover:shadow-md transition-all duration-300'
              size='md'
            />
            <div className='absolute right-4 top-1/2 -translate-y-1/2 hidden lg:flex items-center gap-1 text-xs text-neutral-400 font-medium'>
              <kbd className='px-2 py-1 bg-neutral-100 border border-neutral-200 rounded-md text-xs font-semibold'>
                ⌘
              </kbd>
              <kbd className='px-2 py-1 bg-neutral-100 border border-neutral-200 rounded-md text-xs font-semibold'>
                K
              </kbd>
            </div>
          </div>
        </div>

        {/* Right side - Enhanced Actions and user menu */}
        <div className='flex items-center gap-3'>
          {/* Mobile search button */}
          <Button
            variant='ghost'
            size='icon'
            className='md:hidden h-10 w-10 rounded-xl hover:bg-blue-50 hover:text-blue-600 transition-all duration-300'
            aria-label='Search'
            onClick={() => {
              /* TODO: Implement mobile search */
            }}
          >
            <Search className='h-5 w-5' />
          </Button>

          {/* Quick Actions */}
          <Button
            variant='ghost'
            size='icon'
            className='h-10 w-10 rounded-xl hover:bg-blue-50 hover:text-blue-600 transition-all duration-300 shadow-sm hover:shadow-md'
            aria-label='Schedule appointment'
            onClick={() => {
              /* TODO: Navigate to appointments */
            }}
          >
            <Calendar className='h-5 w-5' />
          </Button>

          {/* Notifications with enhanced styling */}
          <div className='relative'>
            <Button
              variant='ghost'
              size='icon'
              className='h-10 w-10 rounded-xl hover:bg-blue-50 hover:text-blue-600 transition-all duration-300 shadow-sm hover:shadow-md'
              aria-label='Notifications'
              onClick={() => {
                /* TODO: Show notifications */
              }}
            >
              <Bell className='h-5 w-5' />
              <Badge
                variant='danger'
                size='sm'
                className='absolute -top-1 -right-1 min-w-[20px] h-[20px] p-0 flex items-center justify-center text-xs font-bold shadow-lg ring-2 ring-white'
              >
                3
              </Badge>
            </Button>
          </div>

          {/* Settings */}
          <Button
            variant='ghost'
            size='icon'
            className='h-10 w-10 rounded-xl hover:bg-neutral-100 hover:text-neutral-700 transition-all duration-300 shadow-sm hover:shadow-md'
            aria-label='Settings'
            onClick={() => {
              /* TODO: Open settings */
            }}
          >
            <Settings className='h-5 w-5' />
          </Button>

          {/* Enhanced User menu */}
          <div className='relative'>
            <Button
              variant='ghost'
              onClick={() => setShowUserMenu(!showUserMenu)}
              className='flex items-center gap-3 px-3 py-2 hover:bg-neutral-100 transition-colors rounded-lg'
            >
              <div className='w-9 h-9 bg-gradient-to-br from-blue-100 to-blue-200 rounded-full flex items-center justify-center'>
                <User className='h-5 w-5 text-blue-600' />
              </div>
              <div className='hidden sm:block text-left'>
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
                    ? 'h-4 w-4 text-neutral-400 transition-transform duration-200 rotate-180'
                    : 'h-4 w-4 text-neutral-400 transition-transform duration-200'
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
                <a
                  href='#'
                  className='flex items-center gap-3 px-4 py-2.5 text-sm font-medium text-neutral-700 hover:bg-neutral-50 transition-colors'
                >
                  <Bell className='h-4 w-4' />
                  Notifications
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
