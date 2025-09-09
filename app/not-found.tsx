/**
 * 404 Not Found Page
 * Global 404 error page for missing routes
 */

'use client';

import React from 'react';
import Link from 'next/link';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Button } from '@/design-system/components/forms/Button';
import { Home, ArrowLeft, Search } from 'lucide-react';

export default function NotFound() {
  return (
    <DashboardLayout>
      <div className='min-h-[60vh] flex items-center justify-center'>
        <div className='max-w-md w-full text-center'>
          {/* 404 Illustration */}
          <div className='mb-8'>
            <div className='w-24 h-24 mx-auto bg-neutral-100 rounded-full flex items-center justify-center mb-4'>
              <Search className='w-12 h-12 text-neutral-400' />
            </div>
            <h1 className='text-6xl font-bold text-neutral-900 mb-2'>404</h1>
            <h2 className='text-xl font-semibold text-neutral-700 mb-2'>
              Page Not Found
            </h2>
            <p className='text-neutral-600'>
              The page you're looking for doesn't exist or has been moved.
            </p>
          </div>

          {/* Action Buttons */}
          <div className='space-y-4'>
            <div className='flex flex-col sm:flex-row gap-3 justify-center'>
              <Link href='/' className='flex items-center'>
                <Button className='flex items-center'>
                  <Home className='w-4 h-4 mr-2' />
                  Go to Dashboard
                </Button>
              </Link>

              <Button variant='secondary' onClick={() => window.history.back()}>
                <ArrowLeft className='w-4 h-4 mr-2' />
                Go Back
              </Button>
            </div>

            <div className='pt-4'>
              <Link href='/patients'>
                <Button variant='ghost'>View All Patients</Button>
              </Link>
            </div>
          </div>

          {/* Help Links */}
          <div className='mt-12 pt-8 border-t border-neutral-200'>
            <p className='text-sm text-neutral-500 mb-4'>
              Need help? Here are some useful links:
            </p>
            <div className='flex flex-wrap justify-center gap-4 text-sm'>
              <Link
                href='/'
                className='text-primary-600 hover:text-primary-700 hover:underline'
              >
                Dashboard
              </Link>
              <Link
                href='/patients'
                className='text-primary-600 hover:text-primary-700 hover:underline'
              >
                Patients
              </Link>
              <Link
                href='/patients/new'
                className='text-primary-600 hover:text-primary-700 hover:underline'
              >
                Add Patient
              </Link>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
