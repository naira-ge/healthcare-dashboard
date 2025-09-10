/**
 * Sidebar Component
 * Navigation sidebar with medical dashboard links
 */

'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import {
  Home,
  Users,
  Calendar,
  ChevronLeft,
  UserCog,
  Edit
} from 'lucide-react';
import { Button } from '@/design-system/components/forms/Button';
import { Badge } from '@/design-system/components/data-display/Badge';
import { useAppStore } from '@/stores/appStore';
import { cn } from '@/design-system/components/utils';

interface NavigationItem {
  name: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string;
  description: string;
}

const navigation: NavigationItem[] = [
  {
    name: 'Dashboard',
    href: '/',
    icon: Home,
    description: 'Overview and statistics'
  },
  {
    name: 'Patients',
    href: '/patients',
    icon: Users,
    badge: '247',
    description: 'Patient management'
  },
  {
    name: 'Appointments',
    href: '/appointments',
    icon: Calendar,
    badge: '12',
    description: 'Schedule and appointments'
  },
  {
    name: 'Users',
    href: '/users',
    icon: UserCog,
    badge: '5',
    description: 'User management and permissions'
  }
];

export function Sidebar() {
  const pathname = usePathname();
  const { sidebarOpen, setSidebarOpen } = useAppStore();

  return (
    <>
      {/* Desktop Sidebar */}
      <aside
        className={cn(
          'fixed top-16 left-0 z-40 h-[calc(100vh-4rem)] bg-white border-r border-neutral-200 transition-all duration-300 ease-in-out',
          sidebarOpen ? 'w-64' : 'w-16',
          'hidden lg:block'
        )}
      >
        <div className='flex flex-col h-full'>
          {/* Enhanced Sidebar toggle */}
          <div className='flex justify-end p-3'>
            <Button
              variant='ghost'
              size='sm'
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className='h-9 w-9 rounded-xl hover:bg-blue-50 hover:text-blue-600 transition-all duration-300 border border-transparent hover:border-blue-200'
              aria-label={sidebarOpen ? 'Collapse sidebar' : 'Expand sidebar'}
            >
              <ChevronLeft
                className={cn(
                  'h-5 w-5 color-red-500 transition-all duration-300 text-neutral-600 hover:text-blue-600',
                  !sidebarOpen && 'rotate-180 color-red-500'
                )}
              />
            </Button>
          </div>

          {/* Navigation */}
          <nav className='flex-1 px-2 pb-4 space-y-1 overflow-y-auto scrollbar-thin'>
            {navigation.map((item) => {
              const isActive = pathname === item.href;
              const Icon = item.icon;

              return (
                <Link key={item.name} href={item.href}>
                  <div
                    className={cn(
                      'group flex items-center px-4 py-3.5 text-sm rounded-2xl transition-all duration-300 relative overflow-hidden',
                      isActive
                        ? 'bg-gradient-to-r from-blue-500 via-blue-600 to-blue-500 text-white shadow-xl border-0 font-extrabold transform scale-[1.02]'
                        : 'text-neutral-700 hover:bg-gradient-to-r hover:from-neutral-100 hover:to-neutral-50 hover:text-neutral-900 font-semibold hover:shadow-md hover:scale-[1.01]'
                    )}
                    title={
                      !sidebarOpen
                        ? `${item.name} - ${item.description}`
                        : undefined
                    }
                  >
                    {/* Active indicator glow effect */}
                    {isActive && (
                      <>
                        <div className='absolute inset-0 bg-gradient-to-r from-blue-400 via-blue-500 to-blue-400 opacity-90 rounded-2xl' />
                        <div className='absolute left-0 top-0 bottom-0 w-1.5 bg-white rounded-r-full shadow-lg' />
                      </>
                    )}

                    <Icon
                      className={cn(
                        'relative z-10 flex-shrink-0 h-5 w-5 transition-all duration-300',
                        isActive
                          ? 'text-white drop-shadow-sm'
                          : 'text-neutral-600 group-hover:text-neutral-800'
                      )}
                    />
                    {sidebarOpen && (
                      <>
                        <span
                          className={cn(
                            'relative z-10 ml-3 truncate transition-all duration-300',
                            isActive
                              ? 'font-extrabold text-white drop-shadow-sm tracking-wide'
                              : 'font-semibold text-neutral-700 group-hover:text-neutral-900'
                          )}
                        >
                          {item.name}
                        </span>
                        {item.badge && (
                          <Badge
                            variant={isActive ? 'secondary' : 'neutral'}
                            size='sm'
                            className={cn(
                              'relative z-10 ml-auto transition-all duration-300',
                              isActive
                                ? 'bg-white/20 text-white border-white/30 font-bold backdrop-blur-sm shadow-lg'
                                : 'bg-neutral-200 text-neutral-700 border-neutral-300 font-semibold hover:bg-neutral-300 hover:text-neutral-800'
                            )}
                          >
                            {item.badge}
                          </Badge>
                        )}
                      </>
                    )}
                  </div>
                </Link>
              );
            })}
          </nav>

          {/* Enhanced Footer - System Status */}
          {sidebarOpen && (
            <div className='p-4 border-t border-neutral-200 bg-gradient-to-r from-neutral-50 to-neutral-100/50'>
              <div className='space-y-3'>
                <div className='flex items-center justify-between'>
                  <div className='flex items-center'>
                    <div className='w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse shadow-lg'></div>
                    <span className='ml-2.5 text-xs font-bold text-neutral-800'>
                      System Online
                    </span>
                  </div>
                  <div className='text-xs font-medium text-green-600'>
                    99.9%
                  </div>
                </div>
                <div className='text-xs space-y-1'>
                  <div className='flex justify-between'>
                    <span className='text-neutral-600 font-medium'>
                      Active Patients
                    </span>
                    <span className='font-bold text-neutral-800'>247</span>
                  </div>
                  <div className='flex justify-between'>
                    <span className='text-neutral-600 font-medium'>
                      Today&apos;s Appointments
                    </span>
                    <span className='font-bold text-blue-600'>12</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </aside>

      {/* Mobile Sidebar */}
      <aside
        className={cn(
          'fixed top-16 left-0 z-40 h-[calc(100vh-4rem)] w-64 bg-white border-r border-neutral-200 transition-transform duration-300 ease-in-out lg:hidden',
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        <div className='flex flex-col h-full'>
          {/* Navigation */}
          <nav className='flex-1 px-2 py-4 space-y-1 overflow-y-auto scrollbar-thin'>
            {navigation.map((item) => {
              const isActive = pathname === item.href;
              const Icon = item.icon;

              return (
                <Link key={item.name} href={item.href}>
                  <div
                    className={cn(
                      'group flex items-center px-4 py-3.5 text-sm rounded-2xl transition-all duration-300 relative overflow-hidden',
                      isActive
                        ? 'bg-gradient-to-r from-blue-500 via-blue-600 to-blue-500 text-white shadow-xl border-0 font-extrabold transform scale-[1.02]'
                        : 'text-neutral-700 hover:bg-gradient-to-r hover:from-neutral-100 hover:to-neutral-50 hover:text-neutral-900 font-semibold hover:shadow-md hover:scale-[1.01]'
                    )}
                    onClick={() => setSidebarOpen(false)}
                  >
                    {/* Active indicator glow effect */}
                    {isActive && (
                      <>
                        <div className='absolute inset-0 bg-gradient-to-r from-blue-400 via-blue-500 to-blue-400 opacity-90 rounded-2xl' />
                        <div className='absolute left-0 top-0 bottom-0 w-1.5 bg-white rounded-r-full shadow-lg' />
                      </>
                    )}

                    <Icon
                      className={cn(
                        'relative z-10 flex-shrink-0 h-5 w-5 transition-all duration-300',
                        isActive
                          ? 'text-white drop-shadow-sm'
                          : 'text-neutral-600 group-hover:text-neutral-800'
                      )}
                    />
                    <span
                      className={cn(
                        'relative z-10 ml-3 truncate transition-all duration-300',
                        isActive
                          ? 'font-extrabold text-white drop-shadow-sm tracking-wide'
                          : 'font-semibold text-neutral-700 group-hover:text-neutral-900'
                      )}
                    >
                      {item.name}
                    </span>
                    {item.badge && (
                      <Badge
                        variant={isActive ? 'secondary' : 'neutral'}
                        size='sm'
                        className={cn(
                          'relative z-10 ml-auto transition-all duration-300',
                          isActive
                            ? 'bg-white/20 text-white border-white/30 font-bold backdrop-blur-sm shadow-lg'
                            : 'bg-neutral-200 text-neutral-700 border-neutral-300 font-semibold hover:bg-neutral-300 hover:text-neutral-800'
                        )}
                      >
                        {item.badge}
                      </Badge>
                    )}
                  </div>
                </Link>
              );
            })}
          </nav>

          {/* Enhanced Mobile Footer */}
          <div className='p-4 border-t border-neutral-200 bg-gradient-to-r from-neutral-50 to-neutral-100/50'>
            <div className='space-y-3'>
              <div className='flex items-center justify-between'>
                <div className='flex items-center'>
                  <div className='w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse shadow-lg'></div>
                  <span className='ml-2.5 text-xs font-bold text-neutral-800'>
                    System Online
                  </span>
                </div>
                <div className='text-xs font-medium text-green-600'>99.9%</div>
              </div>
              <div className='text-xs space-y-1'>
                <div className='flex justify-between'>
                  <span className='text-neutral-600 font-medium'>
                    Active Patients
                  </span>
                  <span className='font-bold text-neutral-800'>247</span>
                </div>
                <div className='flex justify-between'>
                  <span className='text-neutral-600 font-medium'>
                    Today&apos;s Appointments
                  </span>
                  <span className='font-bold text-blue-600'>12</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
