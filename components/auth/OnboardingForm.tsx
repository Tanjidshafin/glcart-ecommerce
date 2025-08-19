'use client';

import type React from 'react';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/hooks/useAuth';
import { Crown } from 'lucide-react';

export function OnboardingForm() {
  const [selectedGoal, setSelectedGoal] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { completeOnboarding } = useAuth();
  const router = useRouter();
  const handleGoalSelect = (goal: string) => {
    setSelectedGoal(goal);
  };
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedGoal) {
      setError('Please select your main goal');
      return;
    }
    setLoading(true);
    setError('');
    try {
      await completeOnboarding(selectedGoal);
      window.location.href = '/';
    } catch (error: any) {
      setError('Failed to save your preference. Please try again.');
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className='min-h-screen bg-gray-900 flex items-center justify-center p-4'>
      <div className='w-full max-w-md'>
        <div className='flex justify-center mb-8'>
          <div className='w-14 h-14 rounded-lg flex items-center justify-center'>
            <img src='/images/gldcart-logo.jpg' alt='GLD Cart Logo' className='w-full rounded-2xl' />
          </div>
        </div>
        <div className='text-center mb-8'>
          <h1 className='text-2xl font-semibold text-white mb-2'>Welcome to Gldcart</h1>
        </div>
        <div className='bg-gray-800 min-h-[300px] rounded-2xl border border-gray-400 p-6'>
          <div className='text-center max-w-[320px] mx-auto'>
            <h2 className='text-xl font-semibold text-white mb-5'>Let's get to know you</h2>
            <p className='text-gray-300 text-md mb-2'>What's your main goal in using Gldcart?</p>
          </div>
          <form onSubmit={handleSubmit} className='space-y-6 max-w-[320px] mx-auto'>
            {error && (
              <div className='bg-red-500/10 border border-red-500/20 rounded-lg p-3'>
                <p className='text-red-400 text-sm text-center'>{error}</p>
              </div>
            )}
            <div className='space-y-3'>
              <Button
                type='button'
                variant='outline'
                onClick={() => handleGoalSelect('customer')}
                className={`w-full py-4 h-10 text-left font-semibold transition-all ${
                  selectedGoal === 'customer'
                    ? 'bg-purple-600 border-purple-600 text-white hover:bg-purple-700 hover:text-white'
                    : 'bg-transparent border-gray-600 text-gray-300 hover:bg-gray-700 hover:text-white hover:border-gray-500'
                }`}>
                Customer
              </Button>
              <Button
                type='button'
                variant='outline'
                onClick={() => handleGoalSelect('seller')}
                className={`w-full py-4 text-left h-10 font-semibold transition-all ${
                  selectedGoal === 'seller'
                    ? 'bg-purple-600 border-purple-600 hover:text-white text-white hover:bg-purple-700'
                    : 'bg-transparent border-gray-600 text-gray-300 hover:text-white hover:bg-gray-700 hover:border-gray-500'
                }`}>
                Become a Seller
              </Button>
            </div>
            <div className='text-center -mt-3'>
              <p className='text-gray-300 text-start text-[10px]'>
                This site is protected by reCAPTCHA and the Google{' '}
                <span className='text-blue-500 cursor-pointer hover:underline duration-300'>Privacy policy</span> and{' '}
                <span className='text-blue-500 cursor-pointer hover:underline duration-300'>Terms of Services</span>{' '}
                apply.
              </p>
            </div>
            {selectedGoal && (
              <Button
                type='submit'
                disabled={loading || !selectedGoal}
                className='w-full bg-purple-600 hover:bg-purple-700 text-white font-medium py-3 rounded-lg transition-colors disabled:opacity-50'>
                {loading ? 'Getting started...' : 'Continue'}
              </Button>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}
