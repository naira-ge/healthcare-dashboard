/**
 * Real-Time Activity Feed Component
 * Enhanced activity tracking with WebSocket integration
 * Implements TAKE_HOME_TASK.md Real-time Features stretch goal
 */

'use client';

import React, { useState, useEffect, useCallback, useMemo, memo } from 'react';
import {
  Activity,
  User,
  Calendar,
  Heart,
  AlertTriangle,
  CheckCircle,
  Bell,
  Pause,
  Play
} from 'lucide-react';
import { cn, formatDate } from '@/lib/utils';
import { Button } from '@/design-system/components/forms/Button';
import { Badge } from '@/design-system/components/data-display/Badge';
import { EnhancedSelect } from '@/design-system/components/forms/EnhancedSelect';
import { SearchInput } from '@/design-system/components/complex/SearchInput';
import {
  getWebSocketService,
  ActivityMessage
} from '@/services/WebSocketService';
import { useUserSessionStore } from '@/stores/userSessionStore';

// Severity options for the enhanced select
const severityOptions = [
  { value: 'all', label: 'All Severity', color: 'default' as const },
  { value: 'low', label: 'Low', color: 'green' as const },
  { value: 'medium', label: 'Medium', color: 'orange' as const },
  { value: 'high', label: 'High', color: 'red' as const },
  { value: 'critical', label: 'Critical', color: 'red' as const }
];

export interface ActivityItem {
  id: string;
  type:
    | 'patient_checkin'
    | 'patient_checkout'
    | 'vitals_updated'
    | 'medication_administered'
    | 'appointment_scheduled'
    | 'appointment_cancelled'
    | 'emergency_alert'
    | 'lab_result'
    | 'patient_created'
    | 'patient_updated'
    | 'user_login'
    | 'system_alert';
  patientName?: string;
  patientId?: string;
  user: string;
  timestamp: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  description: string;
  metadata?: Record<string, any>;
  isRead: boolean;
  isRealTime: boolean;
}

interface RealTimeActivityFeedProps {
  maxItems?: number;
  showFilters?: boolean;
  autoUpdate?: boolean;
  height?: number;
  onActivityClick?: (activity: ActivityItem) => void;
}

// Memoized activity item component for performance
const ActivityItemComponent = memo(
  ({
    activity,
    onClick,
    onMarkRead,
    onDelete
  }: {
    activity: ActivityItem;
    onClick?: (activity: ActivityItem) => void;
    onMarkRead?: (id: string) => void;
    onDelete?: (id: string) => void;
  }) => {
    const getActivityIcon = (type: ActivityItem['type']) => {
      switch (type) {
        case 'patient_checkin':
        case 'patient_checkout':
          return User;
        case 'appointment_scheduled':
        case 'appointment_cancelled':
          return Calendar;
        case 'vitals_updated':
        case 'medication_administered':
          return Heart;
        case 'emergency_alert':
        case 'system_alert':
          return AlertTriangle;
        case 'lab_result':
          return CheckCircle;
        default:
          return Activity;
      }
    };

    const getSeverityColor = (severity: ActivityItem['severity']) => {
      switch (severity) {
        case 'critical':
          return 'text-red-600 bg-red-50 border-red-200';
        case 'high':
          return 'text-orange-600 bg-orange-50 border-orange-200';
        case 'medium':
          return 'text-yellow-600 bg-yellow-50 border-yellow-200';
        case 'low':
          return 'text-green-600 bg-green-50 border-green-200';
        default:
          return 'text-neutral-600 bg-neutral-50 border-neutral-200';
      }
    };

    const Icon = getActivityIcon(activity.type);

    return (
      <div
        className={cn(
          'group flex items-start space-x-3 p-4 rounded-xl transition-all duration-200 cursor-pointer border',
          activity.isRead
            ? 'bg-neutral-50 border-neutral-100 hover:bg-neutral-100'
            : 'bg-white border-blue-200 shadow-sm hover:shadow-md',
          activity.isRealTime && 'ring-2 ring-blue-500/20 animate-pulse'
        )}
        onClick={() => onClick?.(activity)}
      >
        {/* Activity Icon */}
        <div
          className={cn(
            'flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center border-2',
            getSeverityColor(activity.severity)
          )}
        >
          <Icon className='w-5 h-5' />
        </div>

        {/* Activity Content */}
        <div className='flex-1 min-w-0'>
          <div className='flex items-start justify-between'>
            <div className='flex-1 min-w-0'>
              <p
                className={cn(
                  'text-sm font-medium truncate',
                  activity.isRead ? 'text-neutral-700' : 'text-neutral-900'
                )}
              >
                {activity.description}
              </p>
              <div className='flex items-center space-x-2 mt-1'>
                <span
                  className={cn(
                    'text-xs',
                    activity.isRead ? 'text-neutral-500' : 'text-neutral-600'
                  )}
                >
                  {activity.user}
                </span>
                <span className='text-neutral-400'>•</span>
                <time
                  className={cn(
                    'text-xs',
                    activity.isRead ? 'text-neutral-500' : 'text-neutral-600'
                  )}
                >
                  {formatDate(activity.timestamp)}
                </time>
                {activity.patientName && (
                  <>
                    <span className='text-neutral-400'>•</span>
                    <span
                      className={cn(
                        'text-xs font-medium',
                        activity.isRead ? 'text-neutral-600' : 'text-blue-600'
                      )}
                    >
                      {activity.patientName}
                    </span>
                  </>
                )}
              </div>
            </div>

            {/* Severity Badge */}
            <div className='flex items-center space-x-2 ml-2'>
              {activity.isRealTime && (
                <Badge
                  variant='secondary'
                  className='text-xs bg-blue-50 text-blue-600 border-blue-200 animate-pulse'
                >
                  Live
                </Badge>
              )}
              <Badge
                variant='secondary'
                className={cn(
                  'text-xs capitalize',
                  getSeverityColor(activity.severity)
                )}
              >
                {activity.severity}
              </Badge>
            </div>
          </div>

          {/* Actions (shown on hover) */}
          <div className='flex items-center space-x-1 mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200'>
            {!activity.isRead && (
              <Button
                variant='ghost'
                size='sm'
                onClick={(e) => {
                  e.stopPropagation();
                  onMarkRead?.(activity.id);
                }}
                className='text-xs h-6 px-2 text-blue-600 hover:bg-blue-50'
              >
                Mark as read
              </Button>
            )}
          </div>
        </div>
      </div>
    );
  }
);

ActivityItemComponent.displayName = 'ActivityItemComponent';

export const RealTimeActivityFeed: React.FC<RealTimeActivityFeedProps> = ({
  maxItems = 50,
  showFilters = true,
  autoUpdate = true,
  height = 400,
  onActivityClick
}) => {
  const [activities, setActivities] = useState<ActivityItem[]>([]);
  const [filteredActivities, setFilteredActivities] = useState<ActivityItem[]>(
    []
  );
  const [isRealTimeEnabled, setIsRealTimeEnabled] = useState(autoUpdate);
  const [selectedSeverity, setSelectedSeverity] = useState<
    'all' | ActivityItem['severity']
  >('all');
  const [showOnlyUnread, setShowOnlyUnread] = useState(false);
  const [isConnected, setIsConnected] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const webSocketService = getWebSocketService();
  const userSession = useUserSessionStore();

  // Initialize with mock data and setup WebSocket
  useEffect(() => {
    // Mock initial activities
    const mockActivities: ActivityItem[] = [
      {
        id: '1',
        type: 'patient_checkin',
        patientName: 'Sarah Johnson',
        patientId: 'p-001',
        user: 'Dr. Michael Chen',
        timestamp: new Date(Date.now() - 300000).toISOString(),
        severity: 'low',
        description: 'Patient checked in for cardiology appointment',
        isRead: false,
        isRealTime: false
      },
      {
        id: '2',
        type: 'emergency_alert',
        patientName: 'Robert Williams',
        patientId: 'p-002',
        user: 'Nurse Lisa Park',
        timestamp: new Date(Date.now() - 600000).toISOString(),
        severity: 'critical',
        description:
          'Emergency: Patient experiencing chest pain, requires immediate attention',
        isRead: false,
        isRealTime: false
      },
      {
        id: '3',
        type: 'vitals_updated',
        patientName: 'Emily Davis',
        patientId: 'p-003',
        user: 'Nurse Jennifer Brown',
        timestamp: new Date(Date.now() - 900000).toISOString(),
        severity: 'medium',
        description:
          'Blood pressure elevated: 150/95 mmHg, monitoring required',
        isRead: true,
        isRealTime: false
      }
    ];

    setActivities(mockActivities);

    // WebSocket connection status
    const handleConnectionChange = () => {
      setIsConnected(webSocketService.getConnectionStatus());
    };

    const unsubscribeConnection = webSocketService.subscribe(
      'connected',
      handleConnectionChange
    );
    const unsubscribeDisconnection = webSocketService.subscribe(
      'disconnected',
      handleConnectionChange
    );

    handleConnectionChange(); // Initial status

    return () => {
      unsubscribeConnection();
      unsubscribeDisconnection();
    };
  }, [webSocketService]);

  // Real-time activity subscription
  useEffect(() => {
    if (!isRealTimeEnabled) return;

    const unsubscribe = webSocketService.subscribeToActivityFeed(
      (message: ActivityMessage) => {
        const newActivity: ActivityItem = {
          id: message.id,
          type: message.data.activityType as ActivityItem['type'],
          patientName: message.data.patientName,
          user: message.data.user,
          timestamp: message.data.timestamp,
          severity: message.data.severity,
          description: message.data.description,
          isRead: false,
          isRealTime: true
        };

        setActivities((prev) => {
          const updated = [newActivity, ...prev];
          return updated.slice(0, maxItems);
        });

        // Remove real-time indicator after 5 seconds
        setTimeout(() => {
          setActivities((prev) =>
            prev.map((activity) =>
              activity.id === newActivity.id
                ? { ...activity, isRealTime: false }
                : activity
            )
          );
        }, 5000);
      }
    );

    return unsubscribe;
  }, [isRealTimeEnabled, maxItems, webSocketService]);

  // Filtering logic
  useEffect(() => {
    let filtered = activities;

    if (selectedSeverity !== 'all') {
      filtered = filtered.filter(
        (activity) => activity.severity === selectedSeverity
      );
    }

    if (showOnlyUnread) {
      filtered = filtered.filter((activity) => !activity.isRead);
    }

    // Search functionality
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      filtered = filtered.filter((activity) => {
        return (
          activity.patientName?.toLowerCase().includes(query) ||
          activity.user.toLowerCase().includes(query) ||
          activity.description.toLowerCase().includes(query) ||
          activity.type.toLowerCase().includes(query) ||
          activity.severity.toLowerCase().includes(query)
        );
      });
    }

    setFilteredActivities(filtered);
  }, [activities, selectedSeverity, showOnlyUnread, searchQuery]);

  const handleMarkAsRead = useCallback((activityId: string) => {
    setActivities((prev) =>
      prev.map((activity) =>
        activity.id === activityId ? { ...activity, isRead: true } : activity
      )
    );
  }, []);

  const handleDeleteActivity = useCallback((activityId: string) => {
    setActivities((prev) =>
      prev.filter((activity) => activity.id !== activityId)
    );
  }, []);

  const handleMarkAllAsRead = useCallback(() => {
    setActivities((prev) =>
      prev.map((activity) => ({ ...activity, isRead: true }))
    );
  }, []);

  const unreadCount = useMemo(
    () => activities.filter((activity) => !activity.isRead).length,
    [activities]
  );

  // Simulate real-time updates for demo
  useEffect(() => {
    if (!isRealTimeEnabled || !isConnected) return;

    const interval = setInterval(() => {
      // Simulate random activity
      const activityTypes: ActivityItem['type'][] = [
        'patient_checkin',
        'vitals_updated',
        'medication_administered',
        'appointment_scheduled',
        'lab_result'
      ];
      const severities: ActivityItem['severity'][] = ['low', 'medium', 'high'];
      const patients = ['John Doe', 'Jane Smith', 'Bob Johnson', 'Alice Brown'];
      const users = [
        'Dr. Smith',
        'Nurse Johnson',
        'Dr. Williams',
        'Nurse Davis'
      ];

      const randomActivity: ActivityItem = {
        id: `sim-${Date.now()}`,
        type: activityTypes[Math.floor(Math.random() * activityTypes.length)],
        patientName: patients[Math.floor(Math.random() * patients.length)],
        user: users[Math.floor(Math.random() * users.length)],
        timestamp: new Date().toISOString(),
        severity: severities[Math.floor(Math.random() * severities.length)],
        description: `Simulated ${activityTypes[
          Math.floor(Math.random() * activityTypes.length)
        ].replace('_', ' ')} activity`,
        isRead: false,
        isRealTime: true
      };

      setActivities((prev) => {
        const updated = [randomActivity, ...prev];
        return updated.slice(0, maxItems);
      });

      // Remove real-time indicator
      setTimeout(() => {
        setActivities((prev) =>
          prev.map((activity) =>
            activity.id === randomActivity.id
              ? { ...activity, isRealTime: false }
              : activity
          )
        );
      }, 5000);
    }, 15000); // Every 15 seconds

    return () => clearInterval(interval);
  }, [isRealTimeEnabled, isConnected, maxItems]);

  return (
    <div className='bg-white rounded-2xl border border-neutral-200/60 shadow-sm'>
      {/* Enhanced Header */}
      <div className='p-6 border-b border-neutral-200 bg-gradient-to-r from-white via-blue-50/30 to-white'>
        <div className='flex items-center justify-between'>
          <div className='flex items-center space-x-3'>
            <div className='relative'>
              <Activity className='w-6 h-6 text-blue-600' />
              {unreadCount > 0 && (
                <div className='absolute -top-2 -right-2 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-bold shadow-lg ring-2 ring-white'>
                  {unreadCount > 9 ? '9+' : unreadCount}
                </div>
              )}
            </div>
            <div>
              <h3 className='text-lg font-bold text-neutral-900 tracking-tight'>
                Real-Time Activity
              </h3>
              <div className='flex items-center space-x-2 text-sm'>
                <div
                  className={cn(
                    'w-2 h-2 rounded-full',
                    isConnected ? 'bg-green-500' : 'bg-red-500'
                  )}
                ></div>
                <span className='font-semibold text-neutral-800'>
                  {isConnected ? 'Connected' : 'Disconnected'}
                </span>
                {isRealTimeEnabled && isConnected && (
                  <Badge
                    variant='secondary'
                    className='text-xs bg-green-50 text-green-700 border-green-200 font-semibold'
                  >
                    Live Updates
                  </Badge>
                )}
              </div>
            </div>
          </div>

          <div className='flex items-center space-x-2'>
            <Button
              variant='ghost'
              size='sm'
              onClick={() => setIsRealTimeEnabled(!isRealTimeEnabled)}
              className={cn(
                'text-sm',
                isRealTimeEnabled
                  ? 'text-green-600 hover:bg-green-50'
                  : 'text-neutral-600'
              )}
            >
              {isRealTimeEnabled ? (
                <Pause className='w-4 h-4' />
              ) : (
                <Play className='w-4 h-4' />
              )}
            </Button>
            {unreadCount > 0 && (
              <Button
                variant='outline'
                size='sm'
                onClick={handleMarkAllAsRead}
                className='text-sm'
              >
                Mark all read
              </Button>
            )}
          </div>
        </div>

        {/* Enhanced Filters with Search */}
        {showFilters && (
          <div className='space-y-4 mt-4'>
            {/* Search Input */}
            <div className='flex items-center space-x-4'>
              <div className='flex-1 max-w-md'>
                <SearchInput
                  placeholder='Search activities...'
                  value={searchQuery}
                  onChange={setSearchQuery}
                  className='h-10 bg-white border-2 border-neutral-200 focus:border-blue-400 focus:ring-2 focus:ring-blue-100 font-semibold text-neutral-900 placeholder:text-neutral-500 rounded-lg shadow-sm hover:shadow-md transition-all duration-300'
                  size='md'
                />
              </div>
            </div>

            {/* Filter Controls */}
            <div className='flex items-center space-x-4'>
              <div className='min-w-[160px]'>
                <EnhancedSelect
                  value={
                    severityOptions.find(
                      (option) => option.value === selectedSeverity
                    ) || null
                  }
                  onChange={(selectedOption) => {
                    if (selectedOption && !Array.isArray(selectedOption)) {
                      setSelectedSeverity(
                        selectedOption.value as typeof selectedSeverity
                      );
                    }
                  }}
                  options={severityOptions}
                  placeholder='All Severity'
                  size='md'
                  variant='default'
                  isSearchable={false}
                  isClearable={false}
                  className='w-full'
                />
              </div>

              <label className='flex items-center space-x-2 text-sm font-semibold text-neutral-800'>
                <input
                  type='checkbox'
                  checked={showOnlyUnread}
                  onChange={(e) => setShowOnlyUnread(e.target.checked)}
                  className='w-4 h-4 rounded border-2 border-neutral-300 text-blue-600 focus:ring-2 focus:ring-blue-500 focus:ring-offset-0'
                />
                <span>Unread only</span>
              </label>
            </div>
          </div>
        )}
      </div>

      {/* Activity List */}
      <div className='overflow-y-auto' style={{ maxHeight: height }}>
        {filteredActivities.length === 0 ? (
          <div className='p-8 text-center'>
            <Bell className='w-12 h-12 text-neutral-400 mx-auto mb-4' />
            <h4 className='text-lg font-semibold text-neutral-900 mb-2'>
              No Activities
            </h4>
            <p className='text-neutral-600'>
              {showOnlyUnread
                ? 'No unread activities'
                : 'No activities to display'}
            </p>
          </div>
        ) : (
          <div className='p-4 space-y-2'>
            {filteredActivities.map((activity) => (
              <ActivityItemComponent
                key={activity.id}
                activity={activity}
                onClick={onActivityClick}
                onMarkRead={handleMarkAsRead}
                onDelete={handleDeleteActivity}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default RealTimeActivityFeed;
