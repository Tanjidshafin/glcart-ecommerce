'use client';
import { Button } from '@/components/ui/button';
import { Crown } from 'lucide-react';

interface PasswordChangedModalProps {
  onBackToLogin: () => void;
}

export function PasswordChangedModal({ onBackToLogin }: PasswordChangedModalProps) {
  return (
    <div className='min-h-screen bg-gray-900 flex items-center justify-center p-4'>
      <div className='w-full max-w-md'>
        {/* Logo */}
        <div className='flex justify-center mb-8'>
          <div className='w-12 h-12 bg-yellow-500 rounded-lg flex items-center justify-center'>
            <Crown className='w-6 h-6 text-gray-900' />
          </div>
        </div>

        {/* Header */}
        <div className='text-center mb-8'>
          <h1 className='text-2xl font-semibold text-white mb-2'>Welcome Back to Gldcart</h1>
          <p className='text-gray-400 text-sm'>
            Login to explore, customize, and shop unique creator-made
            <br />
            products.
          </p>
        </div>

        {/* Success Modal */}
        <div className='bg-gray-800 rounded-lg p-6 text-center'>
          {/* Purple checkmark icon matching the design */}
          <div className='w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-4 relative'>
            <div className='w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center'>
              <svg className='w-6 h-6 text-white' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={3} d='M5 13l4 4L19 7' />
              </svg>
            </div>
            {/* Purple decorative elements */}
            <div className='absolute -top-1 -right-1 w-4 h-4 bg-purple-400 rounded-full'></div>
            <div className='absolute -bottom-1 -left-1 w-3 h-3 bg-purple-400 rounded-full'></div>
          </div>

          <h2 className='text-xl font-semibold text-white mb-2'>Password changed</h2>
          <p className='text-gray-400 text-sm mb-6'>
            Your password has been changed successfully
            <br />
            Please login again to continue.
          </p>

          <Button
            onClick={onBackToLogin}
            className='w-full bg-purple-600 hover:bg-purple-700 text-white font-medium py-3 rounded-lg transition-colors'>
            Back to Login
          </Button>

          <div className='text-center mt-4'>
            <p className='text-gray-400 text-sm'>Already have an Account?</p>
          </div>
        </div>
      </div>
    </div>
  );
}
