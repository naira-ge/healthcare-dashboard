'use client';

import React, { useState, useEffect } from 'react';
import { Heart, Shield, Clock, Star, Award, Globe } from 'lucide-react';

/**
 * Enhanced Footer Component
 * Modern healthcare dashboard footer with professional design
 * Following UI patterns from provided design references
 */
export function Footer() {
  // Fix hydration issue with dynamic date
  const [currentYear, setCurrentYear] = useState(2024);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  return (
    <footer
      className='bg-gradient-to-br from-neutral-50 via-white to-neutral-50 border-t border-neutral-200 mt-auto shadow-inner'
      role='contentinfo'
      aria-label='Site footer'
    >
      <div className='max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-10'>
        {/* Main Footer Content */}
        <div className='grid grid-cols-1 md:grid-cols-4 gap-8 mb-8'>
          {/* Brand & Mission */}
          <div className='md:col-span-1'>
            <div className='flex items-center gap-3 mb-4'>
              <div className='w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-md'>
                <span className='text-white font-bold text-lg'>H</span>
              </div>
              <div>
                <h3 className='text-lg font-bold text-neutral-900 tracking-tight'>
                  HealthCare
                </h3>
                <p className='text-xs text-neutral-500 font-medium'>
                  Dashboard Platform
                </p>
              </div>
            </div>
            <p className='text-sm text-neutral-700 font-medium leading-relaxed'>
              Empowering healthcare professionals with intelligent patient
              management and data-driven insights.
            </p>
          </div>

          {/* Healthcare Excellence */}
          <div>
            <h4 className='text-sm font-bold text-neutral-900 mb-4 tracking-wide'>
              HEALTHCARE EXCELLENCE
            </h4>
            <div className='space-y-3'>
              <div className='flex items-center space-x-3'>
                <div className='flex items-center justify-center w-8 h-8 bg-blue-100 rounded-lg'>
                  <Shield
                    className='w-4 h-4 text-blue-600'
                    aria-hidden='true'
                  />
                </div>
                <div>
                  <p className='text-sm font-bold text-neutral-900'>
                    HIPAA Compliant
                  </p>
                  <p className='text-xs text-neutral-600 font-medium'>
                    Enterprise security
                  </p>
                </div>
              </div>
              <div className='flex items-center space-x-3'>
                <div className='flex items-center justify-center w-8 h-8 bg-green-100 rounded-lg'>
                  <Clock
                    className='w-4 h-4 text-green-600'
                    aria-hidden='true'
                  />
                </div>
                <div>
                  <p className='text-sm font-bold text-neutral-900'>
                    24/7 Available
                  </p>
                  <p className='text-xs text-neutral-600 font-medium'>
                    99.9% uptime SLA
                  </p>
                </div>
              </div>
              <div className='flex items-center space-x-3'>
                <div className='flex items-center justify-center w-8 h-8 bg-red-100 rounded-lg'>
                  <Heart className='w-4 h-4 text-red-600' aria-hidden='true' />
                </div>
                <div>
                  <p className='text-sm font-bold text-neutral-900'>
                    Patient Focused
                  </p>
                  <p className='text-xs text-neutral-600 font-medium'>
                    Care quality first
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Platform Features */}
          <div>
            <h4 className='text-sm font-bold text-neutral-900 mb-4 tracking-wide'>
              PLATFORM FEATURES
            </h4>
            <div className='space-y-3'>
              <div className='flex items-center space-x-3'>
                <div className='flex items-center justify-center w-8 h-8 bg-purple-100 rounded-lg'>
                  <Star
                    className='w-4 h-4 text-purple-600'
                    aria-hidden='true'
                  />
                </div>
                <div>
                  <p className='text-sm font-bold text-neutral-900'>
                    Smart Analytics
                  </p>
                  <p className='text-xs text-neutral-600 font-medium'>
                    AI-powered insights
                  </p>
                </div>
              </div>
              <div className='flex items-center space-x-3'>
                <div className='flex items-center justify-center w-8 h-8 bg-orange-100 rounded-lg'>
                  <Award
                    className='w-4 h-4 text-orange-600'
                    aria-hidden='true'
                  />
                </div>
                <div>
                  <p className='text-sm font-bold text-neutral-900'>
                    ISO Certified
                  </p>
                  <p className='text-xs text-neutral-600 font-medium'>
                    Quality standards
                  </p>
                </div>
              </div>
              <div className='flex items-center space-x-3'>
                <div className='flex items-center justify-center w-8 h-8 bg-indigo-100 rounded-lg'>
                  <Globe
                    className='w-4 h-4 text-indigo-600'
                    aria-hidden='true'
                  />
                </div>
                <div>
                  <p className='text-sm font-bold text-neutral-900'>
                    Global Access
                  </p>
                  <p className='text-xs text-neutral-600 font-medium'>
                    Multi-region support
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Support & Resources */}
          <div>
            <h4 className='text-sm font-bold text-neutral-900 mb-4 tracking-wide'>
              SUPPORT & RESOURCES
            </h4>
            <nav className='space-y-2' aria-label='Footer support navigation'>
              <a
                href='#documentation'
                className='block text-sm font-medium text-neutral-700 hover:text-blue-600 transition-colors duration-200'
              >
                Documentation
              </a>
              <a
                href='#api-reference'
                className='block text-sm font-medium text-neutral-700 hover:text-blue-600 transition-colors duration-200'
              >
                API Reference
              </a>
              <a
                href='#support'
                className='block text-sm font-medium text-neutral-700 hover:text-blue-600 transition-colors duration-200'
              >
                24/7 Support
              </a>
              <a
                href='#training'
                className='block text-sm font-medium text-neutral-700 hover:text-blue-600 transition-colors duration-200'
              >
                Training Center
              </a>
              <a
                href='#community'
                className='block text-sm font-medium text-neutral-700 hover:text-blue-600 transition-colors duration-200'
              >
                Community Forum
              </a>
            </nav>
          </div>
        </div>

        {/* Bottom Section */}
        <div className='pt-8 border-t border-neutral-200'>
          <div className='flex flex-col lg:flex-row justify-between items-center space-y-4 lg:space-y-0'>
            {/* Copyright & Recognition */}
            <div className='text-center lg:text-left'>
              <div className='text-sm font-bold text-neutral-900 mb-1'>
                © {currentYear} HealthCare Dashboard Platform. All rights
                reserved.
              </div>
              <div className='text-xs text-neutral-600 font-medium'>
                Built with{' '}
                <span className='text-red-500 font-bold' aria-label='love'>
                  ♥
                </span>{' '}
                by healthcare technology experts • Trusted by 10,000+
                professionals
              </div>
            </div>

            {/* Legal & Compliance Links */}
            <nav
              className='flex flex-wrap justify-center lg:justify-end gap-6'
              aria-label='Footer legal navigation'
            >
              <a
                href='#privacy'
                className='text-xs font-bold text-neutral-700 hover:text-blue-600 transition-colors duration-200'
                aria-label='Privacy Policy'
              >
                Privacy Policy
              </a>
              <a
                href='#terms'
                className='text-xs font-bold text-neutral-700 hover:text-blue-600 transition-colors duration-200'
                aria-label='Terms of Service'
              >
                Terms of Service
              </a>
              <a
                href='#compliance'
                className='text-xs font-bold text-neutral-700 hover:text-blue-600 transition-colors duration-200'
                aria-label='HIPAA Compliance'
              >
                HIPAA Compliance
              </a>
              <a
                href='#security'
                className='text-xs font-bold text-neutral-700 hover:text-blue-600 transition-colors duration-200'
                aria-label='Security Information'
              >
                Security Center
              </a>
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
