/**
 * Healthcare Dashboard Home Page
 * Main dashboard with overview statistics and recent activity
 */

'use client';

import React from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from '@/lib/queryClient';
import {
  Users,
  Calendar,
  Activity,
  TrendingUp,
  Heart,
  AlertTriangle,
  Clock,
  CheckCircle
} from 'lucide-react';
import { PatientStatusBadge } from '@/design-system/components/healthcare/PatientStatusBadge';
import { UrgencyIndicator } from '@/design-system/components/healthcare/UrgencyIndicator';
import { Button } from '@/design-system/components/forms/Button';

interface StatCardProps {
  title: string;
  value: string;
  change: string;
  changeType: 'positive' | 'negative' | 'neutral';
  icon: React.ComponentType<{ className?: string }>;
}

function StatCard({
  title,
  value,
  change,
  changeType,
  icon: Icon
}: StatCardProps) {
  return (
    <div className='bg-white rounded-lg border border-neutral-200 p-6 shadow-sm'>
      <div className='flex items-center justify-between'>
        <div>
          <p className='text-sm font-medium text-neutral-600'>{title}</p>
          <p className='text-2xl font-bold text-neutral-900'>{value}</p>
        </div>
        <div className='w-12 h-12 bg-primary-50 rounded-lg flex items-center justify-center'>
          <Icon className='w-6 h-6 text-primary-600' />
        </div>
      </div>
      <div className='mt-4 flex items-center'>
        <span
          className={`text-sm font-medium ${
            changeType === 'positive'
              ? 'text-green-600'
              : changeType === 'negative'
              ? 'text-red-600'
              : 'text-neutral-600'
          }`}
        >
          {change}
        </span>
        <span className='text-sm text-neutral-500 ml-2'>from last month</span>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  const stats = [
    {
      title: 'Total Patients',
      value: '247',
      change: '+12%',
      changeType: 'positive' as const,
      icon: Users
    },
    {
      title: 'Appointments Today',
      value: '18',
      change: '+5%',
      changeType: 'positive' as const,
      icon: Calendar
    },
    {
      title: 'Critical Patients',
      value: '3',
      change: '-2',
      changeType: 'positive' as const,
      icon: AlertTriangle
    },
    {
      title: 'Monthly Revenue',
      value: '$124K',
      change: '+18%',
      changeType: 'positive' as const,
      icon: TrendingUp
    }
  ];

  const recentPatients = [
    {
      id: '1',
      name: 'Emily Johnson',
      status: 'critical' as const,
      time: '10 min ago'
    },
    {
      id: '2',
      name: 'Michael Brown',
      status: 'active' as const,
      time: '25 min ago'
    },
    {
      id: '3',
      name: 'Sarah Wilson',
      status: 'pending' as const,
      time: '1 hour ago'
    },
    {
      id: '4',
      name: 'David Martinez',
      status: 'active' as const,
      time: '2 hours ago'
    }
  ];

  const urgentTasks = [
    {
      id: '1',
      task: 'Review lab results for Patient #247',
      urgency: 'critical' as const
    },
    {
      id: '2',
      task: 'Follow up on medication adherence',
      urgency: 'urgent' as const
    },
    {
      id: '3',
      task: 'Schedule surgery consultation',
      urgency: 'urgent' as const
    },
    { id: '4', task: 'Update treatment plan', urgency: 'normal' as const }
  ];

  return (
    <QueryClientProvider client={queryClient}>
      <DashboardLayout>
        <div className='space-y-6'>
          {/* Page Header */}
          <div>
            <h1 className='text-2xl font-bold text-neutral-900'>Dashboard</h1>
            <p className='text-neutral-600'>
              Welcome back, Dr. Smith. Here's what's happening today.
            </p>
          </div>

          {/* Stats Grid */}
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6'>
            {stats.map((stat) => (
              <StatCard key={stat.title} {...stat} />
            ))}
          </div>

          {/* Main Content Grid */}
          <div className='grid grid-cols-1 lg:grid-cols-3 gap-6'>
            {/* Recent Patient Activity */}
            <div className='lg:col-span-2 bg-white rounded-lg border border-neutral-200 shadow-sm'>
              <div className='p-6 border-b border-neutral-200'>
                <div className='flex items-center justify-between'>
                  <h2 className='text-lg font-semibold text-neutral-900'>
                    Recent Patient Activity
                  </h2>
                  <Button variant='outline' size='sm'>
                    View All
                  </Button>
                </div>
              </div>
              <div className='p-6'>
                <div className='space-y-4'>
                  {recentPatients.map((patient) => (
                    <div
                      key={patient.id}
                      className='flex items-center justify-between'
                    >
                      <div className='flex items-center space-x-3'>
                        <div className='w-10 h-10 bg-neutral-100 rounded-full flex items-center justify-center'>
                          <Users className='w-5 h-5 text-neutral-600' />
                        </div>
                        <div>
                          <p className='text-sm font-medium text-neutral-900'>
                            {patient.name}
                          </p>
                          <p className='text-xs text-neutral-500'>
                            {patient.time}
                          </p>
                        </div>
                      </div>
                      <PatientStatusBadge status={patient.status} size='sm' />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Urgent Tasks */}
            <div className='bg-white rounded-lg border border-neutral-200 shadow-sm'>
              <div className='p-6 border-b border-neutral-200'>
                <h2 className='text-lg font-semibold text-neutral-900'>
                  Urgent Tasks
                </h2>
              </div>
              <div className='p-6'>
                <div className='space-y-4'>
                  {urgentTasks.map((task) => (
                    <div key={task.id} className='flex items-start space-x-3'>
                      <UrgencyIndicator
                        level={task.urgency}
                        variant='icon'
                        size='sm'
                        className='mt-0.5'
                      />
                      <div className='flex-1 min-w-0'>
                        <p className='text-sm text-neutral-900'>{task.task}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className='mt-4'>
                  <Button variant='outline' size='sm' fullWidth>
                    View All Tasks
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className='bg-white rounded-lg border border-neutral-200 shadow-sm p-6'>
            <h2 className='text-lg font-semibold text-neutral-900 mb-4'>
              Quick Actions
            </h2>
            <div className='grid grid-cols-2 md:grid-cols-4 gap-4'>
              <Button
                variant='outline'
                className='h-20 flex-col gap-2'
                leftIcon={<Users className='w-5 h-5' />}
              >
                <span>Add Patient</span>
              </Button>
              <Button
                variant='outline'
                className='h-20 flex-col gap-2'
                leftIcon={<Calendar className='w-5 h-5' />}
              >
                <span>Schedule Appointment</span>
              </Button>
              <Button
                variant='outline'
                className='h-20 flex-col gap-2'
                leftIcon={<Activity className='w-5 h-5' />}
              >
                <span>View Reports</span>
              </Button>
              <Button
                variant='outline'
                className='h-20 flex-col gap-2'
                leftIcon={<Heart className='w-5 h-5' />}
              >
                <span>Emergency</span>
              </Button>
            </div>
          </div>
        </div>
      </DashboardLayout>
    </QueryClientProvider>
  );
}
