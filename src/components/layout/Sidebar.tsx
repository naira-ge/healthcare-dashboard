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
  FileText,
  BarChart3,
  Settings,
  ChevronLeft,
  Activity,
  Stethoscope,
  Heart,
  Pill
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
    name: 'Medical Records',
    href: '/records',
    icon: FileText,
    description: 'Patient medical history'
  },
  {
    name: 'Diagnostics',
    href: '/diagnostics',
    icon: Activity,
    description: 'Test results and imaging'
  },
  {
    name: 'Treatments',
    href: '/treatments',
    icon: Stethoscope,
    description: 'Treatment plans and procedures'
  },
  {
    name: 'Medications',
    href: '/medications',
    icon: Pill,
    description: 'Prescription management'
  },
  {
    name: 'Vitals',
    href: '/vitals',
    icon: Heart,
    description: 'Patient vital signs'
  },
  {
    name: 'Analytics',
    href: '/analytics',
    icon: BarChart3,
    description: 'Reports and insights'
  },
  {
    name: 'Settings',
    href: '/settings',
    icon: Settings,
    description: 'System configuration'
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
          {/* Sidebar toggle */}
          <div className='flex justify-end p-2'>
            <Button
              variant='ghost'
              size='icon'
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className='h-8 w-8'
              aria-label='Toggle sidebar'
            >
              <ChevronLeft
                className={cn(
                  'h-4 w-4 transition-transform duration-200',
                  !sidebarOpen && 'rotate-180'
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
                      'group flex items-center px-3 py-3 text-sm rounded-lg transition-all duration-200 relative',
                      isActive
                        ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/30 font-semibold'
                        : 'text-neutral-700 hover:bg-neutral-100 hover:text-neutral-900 font-medium'
                    )}
                    title={
                      !sidebarOpen
                        ? `${item.name} - ${item.description}`
                        : undefined
                    }
                  >
                    {/* Active indicator line */}
                    {isActive && (
                      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-white rounded-r-full" />
                    )}
                    
                    <Icon
                      className={cn(
                        'flex-shrink-0 h-5 w-5 transition-all duration-200',
                        isActive
                          ? 'text-white'
                          : 'text-neutral-500 group-hover:text-neutral-700'
                      )}
                    />
                    {sidebarOpen && (
                      <>
                        <span className={cn(
                          'ml-3 truncate transition-all duration-200',
                          isActive ? 'font-bold' : 'font-medium'
                        )}>
                          {item.name}
                        </span>
                        {item.badge && (
                          <Badge
                            variant={isActive ? 'secondary' : 'outline'}
                            size='sm'
                            className={cn(
                              'ml-auto transition-all duration-200',
                              isActive 
                                ? 'bg-white/20 text-white border-white/30' 
                                : 'bg-neutral-100 text-neutral-600'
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

          {/* Footer - User status */}
          {sidebarOpen && (
            <div className='p-4 border-t border-neutral-200'>
              <div className='flex items-center'>
                <div className='w-2 h-2 bg-green-500 rounded-full'></div>
                <span className='ml-2 text-xs text-neutral-600'>
                  System Online
                </span>
              </div>
              <div className='mt-1 text-xs text-neutral-500'>
                247 active patients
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
                      'group flex items-center px-3 py-3 text-sm rounded-lg transition-all duration-200 relative',
                      isActive
                        ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/30 font-semibold'
                        : 'text-neutral-700 hover:bg-neutral-100 hover:text-neutral-900 font-medium'
                    )}
                    onClick={() => setSidebarOpen(false)}
                  >
                    {/* Active indicator line */}
                    {isActive && (
                      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-white rounded-r-full" />
                    )}
                    
                    <Icon
                      className={cn(
                        'flex-shrink-0 h-5 w-5 transition-all duration-200',
                        isActive
                          ? 'text-white'
                          : 'text-neutral-500 group-hover:text-neutral-700'
                      )}
                    />
                    <span className={cn(
                      'ml-3 truncate transition-all duration-200',
                      isActive ? 'font-bold' : 'font-medium'
                    )}>
                      {item.name}
                    </span>
                    {item.badge && (
                      <Badge
                        variant={isActive ? 'secondary' : 'outline'}
                        size='sm'
                        className={cn(
                          'ml-auto transition-all duration-200',
                          isActive 
                            ? 'bg-white/20 text-white border-white/30' 
                            : 'bg-neutral-100 text-neutral-600'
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

          {/* Footer */}
          <div className='p-4 border-t border-neutral-200'>
            <div className='flex items-center'>
              <div className='w-2 h-2 bg-green-500 rounded-full'></div>
              <span className='ml-2 text-xs text-neutral-600'>
                System Online
              </span>
            </div>
            <div className='mt-1 text-xs text-neutral-500'>
              247 active patients
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
