'use client';

import React from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from '@/lib/queryClient';
import { LazyUserManagementWithFallback } from '@/components/performance/LazyComponents';

export default function UsersPage() {
  return (
    <QueryClientProvider client={queryClient}>
      <DashboardLayout>
        {/* Lazy-loaded User Management with Performance Optimization */}
        <LazyUserManagementWithFallback />
      </DashboardLayout>
    </QueryClientProvider>
  );
}
