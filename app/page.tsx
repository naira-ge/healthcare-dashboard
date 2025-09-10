/**
 * Healthcare Dashboard Home Page
 * Modern, professional healthcare dashboard with enhanced UI/UX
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
  Heart,
  AlertTriangle,
  Clock,
  Stethoscope,
  Brain,
  UserCheck,
  BarChart3,
  Zap
} from 'lucide-react';
import { UrgencyIndicator } from '@/design-system/components/healthcare/UrgencyIndicator';
import { Button } from '@/design-system/components/forms/Button';
import {
  LazyRealTimeActivityFeed,
  LazyComponentWrapper
} from '@/components/performance/LazyComponents';

interface StatCardProps {
  readonly title: string;
  readonly value: string;
  readonly change: string;
  readonly changeType: 'positive' | 'negative' | 'neutral';
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly description?: string;
  readonly trend?: string;
  readonly color?: 'blue' | 'green' | 'red' | 'purple' | 'emerald';
}

function StatCard({
  title,
  value,
  change,
  changeType,
  icon: Icon,
  description = 'from last month',
  trend,
  color = 'blue'
}: StatCardProps) {
  const colorClasses = {
    blue: 'bg-blue-50 text-blue-600 border-blue-100 shadow-blue-100/50',
    green: 'bg-green-50 text-green-600 border-green-100 shadow-green-100/50',
    red: 'bg-red-50 text-red-600 border-red-100 shadow-red-100/50',
    purple:
      'bg-purple-50 text-purple-600 border-purple-100 shadow-purple-100/50',
    emerald:
      'bg-emerald-50 text-emerald-600 border-emerald-100 shadow-emerald-100/50'
  };

  const getChangeClasses = (type: StatCardProps['changeType']) => {
    if (type === 'positive') return 'text-green-700 bg-green-50';
    if (type === 'negative') return 'text-red-700 bg-red-50';
    return 'text-neutral-700 bg-neutral-50';
  };

  return (
    <div className='group bg-white rounded-2xl border border-neutral-200/60 p-6 shadow-sm hover:shadow-xl transition-all duration-300 hover:scale-[1.02] cursor-pointer'>
      <div className='flex items-start justify-between mb-4'>
        <div className='flex-1'>
          <p className='text-sm font-semibold text-neutral-500 uppercase tracking-wide mb-1'>
            {title}
          </p>
          <p className='text-3xl font-bold text-neutral-900 mb-1'>{value}</p>
          <p className='text-xs text-neutral-600 font-medium'>{description}</p>
        </div>
        <div
          className={`w-14 h-14 rounded-2xl border-2 flex items-center justify-center transition-all duration-300 group-hover:scale-110 shadow-lg ${colorClasses[color]}`}
        >
          <Icon className='w-7 h-7' />
        </div>
      </div>
      <div className='flex items-center justify-between'>
        <span
          className={`text-sm font-bold px-3 py-1 rounded-lg ${getChangeClasses(
            changeType
          )}`}
        >
          {change}
        </span>
        {trend && (
          <span className='text-xs text-neutral-500 font-medium'>{trend}</span>
        )}
      </div>
    </div>
  );
}

export default function DashboardPage() {
  const getMetricIconColor = (color?: string) => {
    switch (color) {
      case 'blue':
        return 'text-blue-600';
      case 'green':
        return 'text-green-600';
      case 'red':
        return 'text-red-600';
      case 'purple':
        return 'text-purple-600';
      case 'orange':
        return 'text-orange-600';
      case 'emerald':
        return 'text-emerald-600';
      default:
        return 'text-blue-600';
    }
  };

  const stats = [
    {
      title: 'Total Patients',
      value: '247',
      change: '+12%',
      changeType: 'positive' as const,
      icon: UserCheck,
      color: 'blue' as const,
      description: 'Active patient records',
      trend: '+5 this week'
    },
    {
      title: "Today's Appointments",
      value: '18',
      change: '+5%',
      changeType: 'positive' as const,
      icon: Calendar,
      color: 'green' as const,
      description: 'Scheduled consultations',
      trend: '2 pending confirmation'
    },
    {
      title: 'Critical Alerts',
      value: '3',
      change: '-2',
      changeType: 'positive' as const,
      icon: AlertTriangle,
      color: 'red' as const,
      description: 'Require immediate attention',
      trend: 'Down from yesterday'
    },
    {
      title: 'System Health',
      value: '99.9%',
      change: '+0.1%',
      changeType: 'positive' as const,
      icon: Activity,
      color: 'emerald' as const,
      description: 'Platform uptime',
      trend: 'All systems operational'
    }
  ];

  const urgentTasks = [
    {
      id: '1',
      task: 'Review lab results for Patient #247',
      urgency: 'critical' as const,
      time: '15 mins ago',
      department: 'Cardiology'
    },
    {
      id: '2',
      task: 'Follow up on medication adherence',
      urgency: 'urgent' as const,
      time: '1 hour ago',
      department: 'General Medicine'
    },
    {
      id: '3',
      task: 'Schedule surgery consultation',
      urgency: 'urgent' as const,
      time: '2 hours ago',
      department: 'Surgery'
    },
    {
      id: '4',
      task: 'Update treatment plan',
      urgency: 'normal' as const,
      time: '3 hours ago',
      department: 'Oncology'
    }
  ];

  const medicalMetrics = [
    {
      title: 'Heart Rate Monitoring',
      value: '127',
      unit: 'BPM',
      status: 'normal',
      icon: Heart,
      color: 'red',
      change: '+2%',
      description: 'Average patient vitals'
    },
    {
      title: 'Blood Pressure',
      value: '120/80',
      unit: 'mmHg',
      status: 'optimal',
      icon: Activity,
      color: 'blue',
      change: 'Stable',
      description: 'Population average'
    },
    {
      title: 'Cognitive Health',
      value: '94%',
      unit: 'Score',
      status: 'excellent',
      icon: Brain,
      color: 'purple',
      change: '+3%',
      description: 'Assessment results'
    }
  ];

  return (
    <QueryClientProvider client={queryClient}>
      <DashboardLayout>
        <div className='space-y-8'>
          {/* Enhanced Header with Medical Context */}
          <div className='bg-gradient-to-r from-white via-blue-50/30 to-white rounded-3xl border border-blue-100/50 p-8 shadow-sm'>
            <div className='flex items-center justify-between'>
              <div>
                <h1 className='text-4xl font-bold bg-gradient-to-r from-blue-900 via-blue-800 to-blue-900 bg-clip-text text-transparent mb-2'>
                  Good Morning, Dr. Smith
                </h1>
                <p className='text-lg text-neutral-600 font-medium mb-4'>
                  You have 3 appointments today • 18 patients requiring
                  attention
                </p>
                <div className='flex items-center space-x-6'>
                  <div className='flex items-center space-x-2'>
                    <div className='w-3 h-3 bg-green-500 rounded-full animate-pulse shadow-lg'></div>
                    <span className='text-sm font-semibold text-green-700'>
                      All Systems Online
                    </span>
                  </div>
                  <div className='flex items-center space-x-2'>
                    <Clock className='w-4 h-4 text-blue-600' />
                    <span className='text-sm font-medium text-blue-700'>
                      Next appointment in 30 minutes
                    </span>
                  </div>
                </div>
              </div>
              <div className='hidden lg:flex items-center space-x-4'>
                <div className='bg-white/80 backdrop-blur-sm rounded-2xl p-4 shadow-lg border border-white/50'>
                  <Stethoscope className='w-12 h-12 text-blue-600' />
                </div>
              </div>
            </div>
          </div>

          {/* Enhanced Stats Grid */}
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6'>
            {stats.map((stat) => (
              <StatCard key={stat.title} {...stat} />
            ))}
          </div>

          {/* Medical Metrics Section */}
          <div className='bg-white rounded-3xl border border-neutral-200/60 shadow-sm p-8'>
            <div className='flex items-center justify-between mb-8'>
              <div>
                <h2 className='text-2xl font-bold text-neutral-900 mb-2'>
                  Patient Vitals Overview
                </h2>
                <p className='text-neutral-600 font-medium'>
                  Real-time monitoring and health indicators
                </p>
              </div>
              <Button variant='outline' className='font-semibold'>
                <BarChart3 className='w-4 h-4 mr-2' />
                View Detailed Report
              </Button>
            </div>

            <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
              {medicalMetrics.map((metric) => {
                const Icon = metric.icon;
                const statusColors = {
                  normal: 'bg-blue-50 text-blue-700 border-blue-200',
                  optimal: 'bg-green-50 text-green-700 border-green-200',
                  excellent: 'bg-purple-50 text-purple-700 border-purple-200'
                };

                return (
                  <div
                    key={metric.title}
                    className='bg-gradient-to-br from-neutral-50 to-white rounded-2xl border border-neutral-200/50 p-6 hover:shadow-lg transition-all duration-300'
                  >
                    <div className='flex items-center justify-between mb-4'>
                      <Icon
                        className={`w-8 h-8 ${getMetricIconColor(
                          metric.color
                        )}`}
                      />
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-bold border ${
                          statusColors[
                            metric.status as keyof typeof statusColors
                          ]
                        }`}
                      >
                        {metric.status.toUpperCase()}
                      </span>
                    </div>
                    <h3 className='text-sm font-semibold text-neutral-600 mb-2'>
                      {metric.title}
                    </h3>
                    <div className='flex items-baseline space-x-2 mb-2'>
                      <span className='text-2xl font-bold text-neutral-900'>
                        {metric.value}
                      </span>
                      <span className='text-sm font-medium text-neutral-500'>
                        {metric.unit}
                      </span>
                    </div>
                    <p className='text-xs text-green-600 font-semibold'>
                      {metric.change} from last reading
                    </p>
                    <p className='text-xs text-neutral-500 mt-1'>
                      {metric.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Main Content Grid */}
          <div className='grid grid-cols-1 lg:grid-cols-3 gap-8'>
            {/* Real-Time Activity Feed */}
            <div className='lg:col-span-2'>
              <LazyComponentWrapper loadingMessage='Loading real-time activity feed...'>
                <LazyRealTimeActivityFeed
                  maxItems={10}
                  showFilters={true}
                  autoUpdate={true}
                  height={500}
                />
              </LazyComponentWrapper>
            </div>

            {/* Enhanced Urgent Tasks */}
            <div className='bg-white rounded-3xl border border-neutral-200/60 shadow-sm overflow-hidden'>
              <div className='bg-gradient-to-r from-red-50 to-orange-50 p-6 border-b border-neutral-200/60'>
                <div className='flex items-center space-x-3'>
                  <div className='w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center'>
                    <Zap className='w-5 h-5 text-red-600' />
                  </div>
                  <div>
                    <h2 className='text-xl font-bold text-neutral-900'>
                      Priority Tasks
                    </h2>
                    <p className='text-sm text-neutral-600 font-medium'>
                      Requiring immediate attention
                    </p>
                  </div>
                </div>
              </div>
              <div className='p-6'>
                <div className='space-y-4'>
                  {urgentTasks.map((task) => (
                    <div
                      key={task.id}
                      className='group p-4 rounded-2xl hover:bg-neutral-50 transition-all duration-300 border border-transparent hover:border-neutral-200'
                    >
                      <div className='flex items-start space-x-3'>
                        <UrgencyIndicator
                          level={task.urgency}
                          variant='icon'
                          size='sm'
                          className='mt-1 transition-all duration-300 group-hover:scale-110'
                        />
                        <div className='flex-1 min-w-0'>
                          <p className='text-sm font-semibold text-neutral-900 mb-1'>
                            {task.task}
                          </p>
                          <div className='flex items-center justify-between'>
                            <span className='text-xs font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded-md'>
                              {task.department}
                            </span>
                            <span className='text-xs text-neutral-500 font-medium'>
                              {task.time}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className='mt-6'>
                  <Button
                    variant='outline'
                    size='sm'
                    className='w-full font-semibold'
                  >
                    View All Priority Tasks
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Enhanced Quick Actions */}
          <div className='bg-gradient-to-br from-white via-blue-50/20 to-white rounded-3xl border border-blue-100/50 shadow-sm p-8'>
            <div className='text-center mb-8'>
              <h2 className='text-2xl font-bold text-neutral-900 mb-2'>
                Quick Actions
              </h2>
              <p className='text-neutral-600 font-medium'>
                Common tasks and workflows
              </p>
            </div>
            <div className='grid grid-cols-2 md:grid-cols-4 gap-6'>
              <Button
                variant='outline'
                className='h-24 flex-col gap-3 hover:shadow-xl hover:scale-105 transition-all duration-300 bg-white/80 backdrop-blur-sm border-blue-200/50 hover:border-blue-300'
              >
                <div className='w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center'>
                  <Users className='w-5 h-5 text-blue-600' />
                </div>
                <span className='font-semibold text-neutral-800'>
                  Add Patient
                </span>
              </Button>
              <Button
                variant='outline'
                className='h-24 flex-col gap-3 hover:shadow-xl hover:scale-105 transition-all duration-300 bg-white/80 backdrop-blur-sm border-green-200/50 hover:border-green-300'
              >
                <div className='w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center'>
                  <Calendar className='w-5 h-5 text-green-600' />
                </div>
                <span className='font-semibold text-neutral-800'>Schedule</span>
              </Button>
              <Button
                variant='outline'
                className='h-24 flex-col gap-3 hover:shadow-xl hover:scale-105 transition-all duration-300 bg-white/80 backdrop-blur-sm border-purple-200/50 hover:border-purple-300'
              >
                <div className='w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center'>
                  <Activity className='w-5 h-5 text-purple-600' />
                </div>
                <span className='font-semibold text-neutral-800'>
                  Analytics
                </span>
              </Button>
              <Button
                variant='outline'
                className='h-24 flex-col gap-3 hover:shadow-xl hover:scale-105 transition-all duration-300 bg-white/80 backdrop-blur-sm border-red-200/50 hover:border-red-300'
              >
                <div className='w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center'>
                  <Heart className='w-5 h-5 text-red-600' />
                </div>
                <span className='font-semibold text-neutral-800'>
                  Emergency
                </span>
              </Button>
            </div>
          </div>
        </div>
      </DashboardLayout>
    </QueryClientProvider>
  );
}
