'use client';

import type React from 'react';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useAuth } from '@/contexts/AuthContext';
import { Crown, Check, Mail } from 'lucide-react';

export function ForgotPasswordForm() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const { sendPasswordResetEmail } = useAuth();
  const router = useRouter();
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await sendPasswordResetEmail(email);
      setSuccess(true);
    } catch (error: any) {
      const errorCode = error.code;
      const shortMessage = errorCode.split('/')[1];
      setError(shortMessage || 'Failed to send reset email');
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    if (error) {
      const timer = setTimeout(() => {
        setError('');
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [error]);
  if (success) {
    return (
      <div className='min-h-screen bg-gray-900 flex items-center justify-center p-4'>
        <div className='w-full max-w-md'>
          {/* Logo */}
          <div className='flex justify-center mb-4'>
            <div className='w-14 h-14 rounded-lg flex items-center justify-center'>
              <img src='/images/gldcart-logo.jpg' alt='GLD Cart Logo' className='w-full rounded-2xl' />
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

          {/* Success Message */}
          <div className='bg-gray-800 rounded-lg p-6 text-center'>
            <div className='w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4'>
              <Check className='w-8 h-8 text-white' />
            </div>
            <h2 className='text-lg font-semibold text-white mb-2'>Check your email</h2>
            <p className='text-gray-400 text-sm mb-6'>We've sent a password reset link to {email}</p>
            <Button
              onClick={() => router.push('/auth/login')}
              className='w-full bg-purple-600 hover:bg-purple-700 text-white font-medium py-3 rounded-lg transition-colors'>
              Back to Login
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className='min-h-screen bg-gray-900 flex items-center justify-center p-4'>
      <div className='w-full max-w-md'>
        <div className='flex justify-center mb-4'>
          <div className='w-14 h-14 rounded-lg flex items-center justify-center'>
            <img src='/images/gldcart-logo.jpg' alt='GLD Cart Logo' className='w-full rounded-2xl' />
          </div>
        </div>
        <div className='text-center mb-8'>
          <h1 className='text-2xl font-semibold text-white mb-2'>Welcome Back to Gldcart</h1>
          <p className='text-gray-400 text-sm'>
            Login to explore, customize, and shop unique creator-made
            <br />
            products.
          </p>
        </div>
        <div className='bg-gray-800 rounded-2xl p-6 border border-gray-4006'>
          <div className='text-start mb-6'>
            <h2 className='text-xl font-semibold text-white mb-2'>Forgot password?</h2>
            <p className='text-gray-400 text-sm'>
              Don't worry! It happens. Please enter the email associated with your account.
            </p>
          </div>
          <form onSubmit={handleSubmit} className={`${error ? '' : 'space-y-6'}`}>
            <div>
              <label htmlFor='email' className='block text-sm font-medium text-gray-400 mb-2'>
                Email
              </label>
              <div className='relative'>
                <Mail
                  className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 
    ${error ? 'text-red-400' : 'text-gray-500'}`}
                />

                <Input
                  id='email'
                  type='email'
                  placeholder='Enter your email'
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className={`bg-gray-800 text-white h-12 pl-10 border placeholder:text-gray-500 focus:ring-purple-500
    ${
      error
        ? 'border-red-400 text-red-400 placeholder:text-red-400 focus:border-red-400 focus:ring-red-400'
        : 'border-gray-400 focus:border-purple-500'
    }
  `}
                />
              </div>
            </div>
            {error && <p className='text-red-400 mt-3 mb-5 text-sm text-start'>{error}</p>}
            <Button
              type='submit'
              disabled={loading}
              className='w-full bg-blue-900 h-12 cursor-pointer hover:bg-blue-900 duration-500 text-white font-medium py-3 rounded-sm'>
              {loading ? 'Sending...' : 'Send code'}
            </Button>
          </form>

          <div className='text-center mt-4'>
            <p className='text-gray-500 text-sm'>
              Don't have an account?{' '}
              <Link href='/auth/register' className='text-purple-500 hover:text-purple-300 transition-colors'>
                Signup
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
