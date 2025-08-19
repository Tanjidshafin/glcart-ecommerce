'use client';

import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { Crown, User, Store } from 'lucide-react';
import { PrivateRoute } from '@/components/PrivateRoute';

export default function DashboardPage() {
  const { user, userProfile, signOut } = useAuth();
  const handleSignOut = async () => {
    try {
      await signOut();
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };
  return (
    <PrivateRoute requireOnboarding={true}>
      <div className='min-h-screen bg-gray-900 p-8'>
        <div className='max-w-4xl mx-auto'>
          <div className='flex items-center justify-between mb-8'>
            <div className='flex items-center space-x-3'>
              <div className='w-10 h-10 bg-yellow-500 rounded-lg flex items-center justify-center'>
                <Crown className='w-5 h-5 text-gray-900' />
              </div>
              <h1 className='text-2xl font-semibold text-white'>Gldcart Dashboard</h1>
            </div>
            <Button
              onClick={handleSignOut}
              variant='outline'
              className='bg-transparent border-gray-700 text-gray-300 hover:bg-gray-800'>
              Sign Out
            </Button>
          </div>
          <div className='bg-gray-800 rounded-lg p-6 mb-6'>
            <div className='flex items-center space-x-4'>
              <div className='w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center'>
                {userProfile?.goal === 'seller' ? (
                  <Store className='w-8 h-8 text-white' />
                ) : (
                  <User className='w-8 h-8 text-white' />
                )}
              </div>
              <div>
                <h2 className='text-xl font-semibold text-white'>
                  Welcome back, {userProfile?.fullName || user?.displayName || 'User'}!
                </h2>
                <p className='text-gray-400'>
                  {userProfile?.goal === 'seller' ? 'Ready to sell your products?' : 'Ready to start shopping?'}
                </p>
              </div>
            </div>
          </div>
          <div className='bg-gray-800 rounded-lg p-6'>
            <h3 className='text-lg font-semibold text-white mb-4'>Account Information</h3>
            <div className='space-y-3'>
              <div className='flex justify-between'>
                <span className='text-gray-400'>Email:</span>
                <span className='text-white'>{user?.email}</span>
              </div>
              <div className='flex justify-between'>
                <span className='text-gray-400'>Full Name:</span>
                <span className='text-white'>{user?.displayName || 'Not provided'}</span>
              </div>
              {userProfile?.phoneNumber && (
                <div className='flex justify-between'>
                  <span className='text-gray-400'>Phone:</span>
                  <span className='text-white'>{userProfile.phoneNumber}</span>
                </div>
              )}
              <div className='flex justify-between'>
                <span className='text-gray-400'>Account Type:</span>
                <span className='text-white capitalize'>{userProfile?.goal === 'seller' ? 'Seller' : 'Customer'}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PrivateRoute>
  );
}
