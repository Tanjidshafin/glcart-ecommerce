'use client';

import type React from 'react';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Crown } from 'lucide-react';
import { confirmPasswordReset } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { PasswordChangedModal } from '../PasswordChangedModal';

export function ResetPasswordForm() {
  const [formData, setFormData] = useState({
    newPassword: '',
    confirmPassword: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();
  const oobCode = searchParams.get('oobCode');
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Validation
    if (formData.newPassword !== formData.confirmPassword) {
      setError('Passwords do not match');
      setLoading(false);
      return;
    }

    if (formData.newPassword.length < 6) {
      setError('Password must be at least 6 characters');
      setLoading(false);
      return;
    }

    if (!oobCode) {
      setError('Invalid reset link. Please request a new password reset.');
      setLoading(false);
      return;
    }

    try {
      await confirmPasswordReset(auth, oobCode, formData.newPassword);
      setSuccess(true);
    } catch (error: any) {
      setError(error.message || 'Failed to reset password');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return <PasswordChangedModal onBackToLogin={() => router.push('/auth/login')} />;
  }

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

        {/* Form */}
        <div className='bg-gray-800 rounded-lg p-6'>
          <div className='text-center mb-6'>
            <h2 className='text-lg font-semibold text-white mb-2'>Reset Your Password</h2>
            <p className='text-gray-400 text-sm'>Please type something you will remember</p>
          </div>

          <form onSubmit={handleSubmit} className='space-y-6'>
            {error && (
              <div className='bg-red-500/10 border border-red-500/20 rounded-lg p-3'>
                <p className='text-red-400 text-sm text-center'>{error}</p>
              </div>
            )}

            <div>
              <label htmlFor='newPassword' className='block text-sm font-medium text-gray-300 mb-2'>
                New password
              </label>
              <Input
                id='newPassword'
                name='newPassword'
                type='password'
                placeholder=''
                value={formData.newPassword}
                onChange={handleChange}
                required
                className='bg-gray-700 border-gray-600 text-white placeholder:text-gray-500 focus:border-purple-500 focus:ring-purple-500'
              />
            </div>

            <div>
              <label htmlFor='confirmPassword' className='block text-sm font-medium text-gray-300 mb-2'>
                Confirm new password
              </label>
              <Input
                id='confirmPassword'
                name='confirmPassword'
                type='password'
                placeholder=''
                value={formData.confirmPassword}
                onChange={handleChange}
                required
                className='bg-gray-700 border-gray-600 text-white placeholder:text-gray-500 focus:border-purple-500 focus:ring-purple-500'
              />
            </div>

            <Button
              type='submit'
              disabled={loading}
              className='w-full bg-purple-600 hover:bg-purple-700 text-white font-medium py-3 rounded-lg transition-colors'>
              {loading ? 'Resetting...' : 'Login'}
            </Button>
          </form>

          <div className='text-center mt-4'>
            <p className='text-gray-400 text-sm'>
              Already Have an Account?{' '}
              <Link href='/auth/login' className='text-purple-400 hover:text-purple-300 transition-colors'>
                Login
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
