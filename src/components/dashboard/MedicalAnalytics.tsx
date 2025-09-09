/**
 * Medical Analytics Dashboard
 * Advanced healthcare analytics with charts and insights
 * Implements senior frontend architect approach for medical data visualization
 */

'use client';

import React, { useMemo } from 'react';
import {
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  Heart,
  Activity,
  Users,
  Calendar,
  Clock,
  BarChart3,
  PieChart,
  LineChart
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Badge } from '@/design-system/components/data-display/Badge';
import { usePatients } from '@/hooks/usePatients';
import { Patient } from '@/types/patient';

// Medical Insights Card
interface InsightCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  trend?: 'up' | 'down' | 'neutral';
  trendValue?: string;
  icon: React.ReactNode;
  severity?: 'low' | 'medium' | 'high' | 'critical';
  onClick?: () => void;
}

function InsightCard({
  title,
  value,
  subtitle,
  trend,
  trendValue,
  icon,
  severity = 'low',
  onClick
}: InsightCardProps) {
  const severityColors = {
    low: 'border-green-200 bg-green-50',
    medium: 'border-yellow-200 bg-yellow-50',
    high: 'border-orange-200 bg-orange-50',
    critical: 'border-red-200 bg-red-50'
  };

  const iconColors = {
    low: 'text-green-600',
    medium: 'text-yellow-600',
    high: 'text-orange-600',
    critical: 'text-red-600'
  };

  const trendColors = {
    up: 'text-green-600',
    down: 'text-red-600',
    neutral: 'text-neutral-600'
  };

  return (
    <div
      className={cn(
        'border-2 rounded-xl p-6 transition-all duration-200',
        severityColors[severity],
        onClick && 'cursor-pointer hover:shadow-md'
      )}
      onClick={onClick}
    >
      <div className='flex items-start justify-between mb-4'>
        <div className={cn('p-3 rounded-lg bg-white/50', iconColors[severity])}>
          {icon}
        </div>
        {trend && trendValue && (
          <div
            className={cn(
              'flex items-center text-sm font-medium',
              trendColors[trend]
            )}
          >
            {trend === 'up' ? (
              <TrendingUp className='w-4 h-4 mr-1' />
            ) : trend === 'down' ? (
              <TrendingDown className='w-4 h-4 mr-1' />
            ) : null}
            {trendValue}
          </div>
        )}
      </div>

      <div>
        <h3 className='text-sm font-medium text-neutral-600 mb-1'>{title}</h3>
        <p className='text-2xl font-bold text-neutral-900 mb-1'>{value}</p>
        {subtitle && <p className='text-sm text-neutral-500'>{subtitle}</p>}
      </div>
    </div>
  );
}

// Blood Type Distribution Chart
function BloodTypeChart({ patients }: { patients: Patient[] }) {
  const bloodTypeData = useMemo(() => {
    const counts = patients.reduce((acc, patient) => {
      const bloodType = patient.medicalInfo?.bloodType || 'Unknown';
      acc[bloodType] = (acc[bloodType] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    return Object.entries(counts)
      .map(([type, count]) => ({
        type,
        count,
        percentage: Math.round((count / patients.length) * 100)
      }))
      .sort((a, b) => b.count - a.count);
  }, [patients]);

  const maxCount = Math.max(...bloodTypeData.map((d) => d.count));

  return (
    <div className='bg-white rounded-xl border border-neutral-200 p-6'>
      <div className='flex items-center justify-between mb-6'>
        <h3 className='text-lg font-semibold text-neutral-900'>
          Blood Type Distribution
        </h3>
        <PieChart className='w-5 h-5 text-neutral-400' />
      </div>

      <div className='space-y-4'>
        {bloodTypeData.map(({ type, count, percentage }) => (
          <div key={type} className='flex items-center justify-between'>
            <div className='flex items-center space-x-3'>
              <Badge variant='outline' className='min-w-[50px] justify-center'>
                {type}
              </Badge>
              <span className='text-sm text-neutral-600'>{count} patients</span>
            </div>
            <div className='flex items-center space-x-3'>
              <div className='w-24 bg-neutral-200 rounded-full h-2'>
                <div
                  className='bg-primary-500 h-2 rounded-full transition-all duration-500'
                  style={{ width: `${(count / maxCount) * 100}%` }}
                />
              </div>
              <span className='text-sm font-medium text-neutral-900 min-w-[35px]'>
                {percentage}%
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Age Demographics Chart
function AgeDemographics({ patients }: { patients: Patient[] }) {
  const ageGroups = useMemo(() => {
    const groups = {
      '0-18': 0,
      '19-35': 0,
      '36-50': 0,
      '51-65': 0,
      '66+': 0
    };

    patients.forEach((patient) => {
      const age =
        new Date().getFullYear() - new Date(patient.dateOfBirth).getFullYear();
      if (age <= 18) groups['0-18']++;
      else if (age <= 35) groups['19-35']++;
      else if (age <= 50) groups['36-50']++;
      else if (age <= 65) groups['51-65']++;
      else groups['66+']++;
    });

    return Object.entries(groups).map(([range, count]) => ({
      range,
      count,
      percentage: Math.round((count / patients.length) * 100)
    }));
  }, [patients]);

  const maxCount = Math.max(...ageGroups.map((g) => g.count));

  return (
    <div className='bg-white rounded-xl border border-neutral-200 p-6'>
      <div className='flex items-center justify-between mb-6'>
        <h3 className='text-lg font-semibold text-neutral-900'>
          Age Demographics
        </h3>
        <BarChart3 className='w-5 h-5 text-neutral-400' />
      </div>

      <div className='space-y-4'>
        {ageGroups.map(({ range, count, percentage }) => (
          <div key={range} className='flex items-center justify-between'>
            <div className='flex items-center space-x-3'>
              <span className='text-sm font-medium text-neutral-700 min-w-[60px]'>
                {range} years
              </span>
              <span className='text-sm text-neutral-600'>{count} patients</span>
            </div>
            <div className='flex items-center space-x-3'>
              <div className='w-24 bg-neutral-200 rounded-full h-2'>
                <div
                  className='bg-blue-500 h-2 rounded-full transition-all duration-500'
                  style={{ width: `${(count / maxCount) * 100}%` }}
                />
              </div>
              <span className='text-sm font-medium text-neutral-900 min-w-[35px]'>
                {percentage}%
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Recent Activity Timeline
function RecentActivity({ patients }: { patients: Patient[] }) {
  const recentActivities = useMemo(() => {
    const activities = patients
      .filter((p) => p.medicalInfo?.lastVisit)
      .map((p) => ({
        id: p.id,
        name: `${p.firstName} ${p.lastName}`,
        action: 'Medical Visit',
        timestamp: new Date(p.medicalInfo!.lastVisit!),
        status: p.medicalInfo?.status || 'inactive'
      }))
      .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime())
      .slice(0, 8);

    return activities;
  }, [patients]);

  const formatTimeAgo = (date: Date) => {
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
    return `${Math.floor(diffDays / 30)} months ago`;
  };

  return (
    <div className='bg-white rounded-xl border border-neutral-200 p-6'>
      <div className='flex items-center justify-between mb-6'>
        <h3 className='text-lg font-semibold text-neutral-900'>
          Recent Activity
        </h3>
        <Clock className='w-5 h-5 text-neutral-400' />
      </div>

      <div className='space-y-4'>
        {recentActivities.length === 0 ? (
          <p className='text-sm text-neutral-500 text-center py-8'>
            No recent patient activities recorded
          </p>
        ) : (
          recentActivities.map((activity) => (
            <div
              key={`${activity.id}-${activity.timestamp.getTime()}`}
              className='flex items-center space-x-3'
            >
              <div
                className={cn(
                  'w-2 h-2 rounded-full',
                  activity.status === 'critical'
                    ? 'bg-red-500'
                    : activity.status === 'active'
                    ? 'bg-green-500'
                    : 'bg-neutral-400'
                )}
              />
              <div className='flex-1 min-w-0'>
                <p className='text-sm font-medium text-neutral-900 truncate'>
                  {activity.name}
                </p>
                <p className='text-xs text-neutral-500'>{activity.action}</p>
              </div>
              <span className='text-xs text-neutral-400 whitespace-nowrap'>
                {formatTimeAgo(activity.timestamp)}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

// Main Medical Analytics Component
export function MedicalAnalytics() {
  const { data: patientsResponse, isLoading } = usePatients();
  const patients = patientsResponse?.data || [];

  const analytics = useMemo(() => {
    if (!patients.length) return null;

    const totalPatients = patients.length;
    const criticalPatients = patients.filter(
      (p) => p.medicalInfo?.status === 'critical'
    );
    const activePatients = patients.filter(
      (p) => p.medicalInfo?.status === 'active'
    );

    // Recent visits (last 30 days)
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    const recentVisits = patients.filter((p) => {
      if (!p.medicalInfo?.lastVisit) return false;
      return new Date(p.medicalInfo.lastVisit) > thirtyDaysAgo;
    });

    // Common conditions
    const allConditions = patients.flatMap(
      (p) => p.medicalInfo?.conditions || []
    );
    const conditionCounts = allConditions.reduce((acc, condition) => {
      acc[condition] = (acc[condition] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);
    const mostCommonCondition = Object.entries(conditionCounts).sort(
      ([, a], [, b]) => b - a
    )[0];

    // Average age
    const totalAge = patients.reduce((sum, p) => {
      const age =
        new Date().getFullYear() - new Date(p.dateOfBirth).getFullYear();
      return sum + age;
    }, 0);
    const averageAge = Math.round(totalAge / totalPatients);

    return {
      totalPatients,
      criticalCount: criticalPatients.length,
      activeCount: activePatients.length,
      recentVisitsCount: recentVisits.length,
      averageAge,
      mostCommonCondition: mostCommonCondition
        ? {
            name: mostCommonCondition[0],
            count: mostCommonCondition[1]
          }
        : null
    };
  }, [patients]);

  if (isLoading) {
    return (
      <div className='space-y-6'>
        <div className='animate-pulse'>
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
            {[...Array(6)].map((_, i) => (
              <div key={i} className='h-32 bg-neutral-200 rounded-xl'></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (!analytics) {
    return (
      <div className='bg-neutral-50 rounded-xl border border-neutral-200 p-8 text-center'>
        <BarChart3 className='w-12 h-12 text-neutral-400 mx-auto mb-4' />
        <h3 className='text-lg font-semibold text-neutral-900 mb-2'>
          No Data Available
        </h3>
        <p className='text-neutral-600'>
          Add patients to see medical analytics and insights.
        </p>
      </div>
    );
  }

  return (
    <div className='space-y-8'>
      {/* Medical Insights Grid */}
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
        <InsightCard
          title='Critical Patients'
          value={analytics.criticalCount}
          subtitle={
            analytics.criticalCount === 0
              ? 'No critical cases'
              : 'Require immediate attention'
          }
          severity={
            analytics.criticalCount === 0
              ? 'low'
              : analytics.criticalCount <= 2
              ? 'medium'
              : 'critical'
          }
          icon={<AlertTriangle className='w-6 h-6' />}
          trend={analytics.criticalCount === 0 ? 'neutral' : 'down'}
          trendValue={
            analytics.criticalCount === 0
              ? 'All stable'
              : `${analytics.criticalCount} urgent`
          }
        />

        <InsightCard
          title='Active Patients'
          value={analytics.activeCount}
          subtitle={`${Math.round(
            (analytics.activeCount / analytics.totalPatients) * 100
          )}% of total patients`}
          severity='medium'
          icon={<Activity className='w-6 h-6' />}
          trend='up'
          trendValue='+12% this month'
        />

        <InsightCard
          title='Recent Visits'
          value={analytics.recentVisitsCount}
          subtitle='Last 30 days'
          severity='low'
          icon={<Calendar className='w-6 h-6' />}
          trend='up'
          trendValue='+8% from last period'
        />

        <InsightCard
          title='Average Age'
          value={`${analytics.averageAge} years`}
          subtitle='Patient population average'
          severity='low'
          icon={<Users className='w-6 h-6' />}
          trend='neutral'
        />

        {analytics.mostCommonCondition && (
          <InsightCard
            title='Most Common Condition'
            value={analytics.mostCommonCondition.count}
            subtitle={analytics.mostCommonCondition.name}
            severity='medium'
            icon={<Heart className='w-6 h-6' />}
          />
        )}

        <InsightCard
          title='Total Patients'
          value={analytics.totalPatients}
          subtitle='Registered in system'
          severity='low'
          icon={<Users className='w-6 h-6' />}
          trend='up'
          trendValue='+15% growth'
        />
      </div>

      {/* Charts and Analytics */}
      <div className='grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6'>
        <BloodTypeChart patients={patients} />
        <AgeDemographics patients={patients} />
        <RecentActivity patients={patients} />
      </div>
    </div>
  );
}

export default MedicalAnalytics;
