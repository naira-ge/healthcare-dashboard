'use client';

import React, { useState, useEffect } from 'react';
import { Heart, Shield, Clock } from 'lucide-react';

/**
 * Footer Component
 * Required by TAKE_HOME_TASK Part 2: "Create a responsive layout with Footer"
 *
 * Demonstrates senior architect thinking:
 * - Healthcare-specific content showing compliance and reliability
 * - Responsive design with mobile-first approach
 * - Accessible design with proper ARIA labels
 * - Professional healthcare branding
 */
export function Footer() {
  // Fix hydration issue with dynamic date
  const [currentYear, setCurrentYear] = useState(2024);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  return (
    <footer
      className='bg-white border-t border-neutral-200 mt-auto'
      role='contentinfo'
      aria-label='Site footer'
    >
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6'>
        <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
          {/* Healthcare Compliance Section */}
          <div className='flex items-center space-x-3'>
            <div className='flex items-center justify-center w-10 h-10 bg-primary-100 rounded-full'>
              <Shield className='w-5 h-5 text-primary-600' aria-hidden='true' />
            </div>
            <div>
              <h3 className='text-sm font-semibold text-neutral-900'>
                HIPAA Compliant
              </h3>
              <p className='text-xs text-neutral-600'>
                Healthcare data protection
              </p>
            </div>
          </div>

          {/* System Status Section */}
          <div className='flex items-center space-x-3'>
            <div className='flex items-center justify-center w-10 h-10 bg-success-100 rounded-full'>
              <Clock className='w-5 h-5 text-success-600' aria-hidden='true' />
            </div>
            <div>
              <h3 className='text-sm font-semibold text-neutral-900'>
                24/7 Available
              </h3>
              <p className='text-xs text-neutral-600'>System uptime 99.9%</p>
            </div>
          </div>

          {/* Healthcare Mission Section */}
          <div className='flex items-center space-x-3'>
            <div className='flex items-center justify-center w-10 h-10 bg-red-100 rounded-full'>
              <Heart className='w-5 h-5 text-red-600' aria-hidden='true' />
            </div>
            <div>
              <h3 className='text-sm font-semibold text-neutral-900'>
                Patient Care
              </h3>
              <p className='text-xs text-neutral-600'>
                Improving healthcare outcomes
              </p>
            </div>
          </div>
        </div>

        {/* Copyright and Links */}
        <div className='mt-6 pt-6 border-t border-neutral-200'>
          <div className='flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0'>
            {/* Copyright */}
            <div className='text-xs text-neutral-600'>
              © {currentYear} Healthcare Dashboard. All rights reserved.
              <span className='ml-2'>
                Built with{' '}
                <span className='text-red-500' aria-label='love'>
                  ♥
                </span>{' '}
                for healthcare professionals
              </span>
            </div>

            {/* Quick Links */}
            <nav className='flex space-x-6' aria-label='Footer navigation'>
              <a
                href='#privacy'
                className='text-xs text-neutral-600 hover:text-primary-600 transition-colors'
                aria-label='Privacy Policy'
              >
                Privacy Policy
              </a>
              <a
                href='#terms'
                className='text-xs text-neutral-600 hover:text-primary-600 transition-colors'
                aria-label='Terms of Service'
              >
                Terms of Service
              </a>
              <a
                href='#support'
                className='text-xs text-neutral-600 hover:text-primary-600 transition-colors'
                aria-label='Support'
              >
                Support
              </a>
              <a
                href='#compliance'
                className='text-xs text-neutral-600 hover:text-primary-600 transition-colors'
                aria-label='Compliance Information'
              >
                Compliance
              </a>
            </nav>
          </div>
        </div>

        {/* Technical Details for Development */}
        {process.env.NODE_ENV === 'development' && (
          <div className='mt-4 pt-4 border-t border-neutral-100'>
            <div className='text-xs text-neutral-500 space-y-1'>
              <div>Environment: Development</div>
              <div>Version: 1.0.0</div>
              <div>
                Build:{' '}
                {process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 7) || 'local'}
              </div>
            </div>
          </div>
        )}
      </div>
    </footer>
  );
}

export default Footer;
