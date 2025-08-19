'use client';

import type React from 'react';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';

interface PrivateRouteProps {
  children: React.ReactNode;
  requireOnboarding?: boolean;
  redirectTo?: string;
}

export function PrivateRoute({ children, requireOnboarding = false, redirectTo = '/auth/login' }: PrivateRouteProps) {
  const { user, userProfile, loading, needsOnboarding } = useAuth();
  const router = useRouter();
  useEffect(() => {
    if (!loading) {
      if (!user) {
        router.push(redirectTo);
        return;
      }
      if (requireOnboarding && needsOnboarding) {
        router.push('/auth/onboarding');
        return;
      }
    }
  }, [user, userProfile, loading, needsOnboarding, requireOnboarding, redirectTo, router]);
  if (loading) {
    return (
      <div className='min-h-screen bg-gray-900 flex items-center justify-center'>
        <div className='text-center'>
          <div className='w-8 h-8 border-4 border-purple-600 border-t-transparent rounded-full animate-spin mx-auto mb-4'></div>
          <div className='text-white text-lg'>Loading...</div>
          <div className='text-gray-400 text-sm mt-2'>Please wait while we verify your session</div>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className='min-h-screen bg-gray-900 flex items-center justify-center'>
        <div className='text-center'>
          <div className='w-8 h-8 border-4 border-purple-600 border-t-transparent rounded-full animate-spin mx-auto mb-4'></div>
          <div className='text-white text-lg'>Redirecting...</div>
          <div className='text-gray-400 text-sm mt-2'>Please wait while we redirect you to login</div>
        </div>
      </div>
    );
  }

  if (requireOnboarding && needsOnboarding) {
    return (
      <div className='min-h-screen bg-gray-900 flex items-center justify-center'>
        <div className='text-center'>
          <div className='w-8 h-8 border-4 border-purple-600 border-t-transparent rounded-full animate-spin mx-auto mb-4'></div>
          <div className='text-white text-lg'>Redirecting...</div>
          <div className='text-gray-400 text-sm mt-2'>Please wait while we redirect you to onboarding</div>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
