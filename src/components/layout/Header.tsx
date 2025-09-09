/**
 * Header Component
 * Top navigation header with search and user menu
 */

'use client';

import React from 'react';
import { Menu, Search, Bell, User, Settings } from 'lucide-react';
import { Button } from '@/design-system/components/forms/Button';
import { SearchInput } from '@/design-system/components/complex/SearchInput';
import { Badge } from '@/design-system/components/data-display/Badge';
import { useAppStore } from '@/stores/appStore';
import { cn } from '@/design-system/components/utils';

export function Header() {
  const { sidebarOpen, setSidebarOpen } = useAppStore();
  const [searchQuery, setSearchQuery] = React.useState('');
  const [showUserMenu, setShowUserMenu] = React.useState(false);

  return (
    <header className='sticky top-0 z-30 bg-white border-b border-neutral-200 shadow-sm'>
      <div className='flex items-center justify-between h-16 px-4 lg:px-8'>
        {/* Left side - Logo and menu toggle */}
        <div className='flex items-center gap-4'>
          <Button
            variant='ghost'
            size='icon'
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className='lg:hidden'
            aria-label='Toggle sidebar'
          >
            <Menu className='h-5 w-5' />
          </Button>

          <div className='flex items-center gap-2'>
            <div className='w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center'>
              <span className='text-white font-bold text-sm'>H</span>
            </div>
            <div className='hidden sm:block'>
              <h1 className='text-lg font-semibold text-neutral-900'>
                Healthcare Dashboard
              </h1>
            </div>
          </div>
        </div>

        {/* Center - Search (hidden on mobile) */}
        <div className='hidden md:flex flex-1 max-w-md mx-8'>
          <SearchInput
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder='Search patients...'
            className='w-full'
          />
        </div>

        {/* Right side - Actions and user menu */}
        <div className='flex items-center gap-2'>
          {/* Mobile search button */}
          <Button
            variant='ghost'
            size='icon'
            className='md:hidden'
            aria-label='Search'
          >
            <Search className='h-5 w-5' />
          </Button>

          {/* Notifications */}
          <div className='relative'>
            <Button variant='ghost' size='icon' aria-label='Notifications'>
              <Bell className='h-5 w-5' />
              <Badge
                variant='danger'
                size='sm'
                className='absolute -top-1 -right-1 min-w-[18px] h-[18px] p-0 flex items-center justify-center text-xs'
              >
                3
              </Badge>
            </Button>
          </div>

          {/* Settings */}
          <Button variant='ghost' size='icon' aria-label='Settings'>
            <Settings className='h-5 w-5' />
          </Button>

          {/* User menu */}
          <div className='relative'>
            <Button
              variant='ghost'
              onClick={() => setShowUserMenu(!showUserMenu)}
              className='flex items-center gap-2 px-3'
            >
              <div className='w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center'>
                <User className='h-4 w-4 text-primary-600' />
              </div>
              <div className='hidden sm:block text-left'>
                <div className='text-sm font-medium text-neutral-900'>
                  Dr. Smith
                </div>
                <div className='text-xs text-neutral-500'>Administrator</div>
              </div>
            </Button>

            {/* User dropdown menu */}
            {showUserMenu && (
              <div className='absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg border border-neutral-200 py-1'>
                <a
                  href='#'
                  className='block px-4 py-2 text-sm text-neutral-700 hover:bg-neutral-50'
                >
                  Profile
                </a>
                <a
                  href='#'
                  className='block px-4 py-2 text-sm text-neutral-700 hover:bg-neutral-50'
                >
                  Settings
                </a>
                <hr className='my-1 border-neutral-200' />
                <a
                  href='#'
                  className='block px-4 py-2 text-sm text-neutral-700 hover:bg-neutral-50'
                >
                  Sign out
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
