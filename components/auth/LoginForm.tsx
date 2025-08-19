'use client';

import type React from 'react';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { useAuth } from '@/hooks/useAuth';
import { FaFacebook, FaGoogle } from 'react-icons/fa';
import { Mail, Lock, Eye, EyeOff } from 'lucide-react';

export function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [facebookLoading, setFacebookLoading] = useState(false);
  const [error, setError] = useState('');
  const { signIn, signInWithGoogle } = useAuth();
  const router = useRouter();
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await signIn(email, password);
      router.push('/');
    } catch (error: any) {
      setError(error.message || 'Failed to sign in');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setGoogleLoading(true);
    setError('');
    try {
      await signInWithGoogle();
      router.push('/');
    } catch (error: any) {
      setError(error.message || 'Failed to sign in with Google');
    } finally {
      setGoogleLoading(false);
    }
  };

  const handleFacebookSignIn = async () => {
    setFacebookLoading(true);
    setError('');
    setFacebookLoading(false);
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
          <h1 className='text-2xl font-semibold text-gray-200 mb-2'>Welcome Back to Gldcart</h1>
          <p className='text-gray-400 text-sm'>
            Login to access, customize, and shop unique products online
            <br />
            anywhere.
          </p>
        </div>
        <div className='bg-gray-800 rounded-2xl p-6 border border-gray-400'>
          <form onSubmit={handleSubmit} className='space-y-6'>
            {error && (
              <div className='bg-red-500/10 border border-red-500/20 rounded-lg p-3'>
                <p className='text-red-400 text-sm'>{error}</p>
              </div>
            )}
            <div>
              <label htmlFor='email' className='block text-sm font-medium text-gray-400 mb-2'>
                Email
              </label>
              <div className='relative'>
                <Mail className='absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500' />
                <Input
                  id='email'
                  type='email'
                  placeholder='Enter your email'
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className='bg-gray-800 text-white h-12 pl-10 border border-gray-400 placeholder:text-gray-500 focus:border-purple-500 focus:ring-purple-500'
                />
              </div>
            </div>
            <div>
              <label htmlFor='password' className='block text-sm font-medium text-gray-400 mb-2'>
                Password
              </label>
              <div className='relative'>
                <Lock className='absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500' />
                <Input
                  id='password'
                  type={showPassword ? 'text' : 'password'}
                  placeholder='Enter your password'
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className='bg-gray-800 border-gray-400 text-white h-12 pl-10 pr-10 rounded-lg placeholder:text-gray-500 focus:border-purple-500 focus:ring-purple-500'
                />
                <button
                  type='button'
                  onClick={() => setShowPassword(!showPassword)}
                  className='absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-400'>
                  {showPassword ? <EyeOff className='w-4 h-4' /> : <Eye className='w-4 h-4' />}
                </button>
              </div>
            </div>
            <div className='flex items-center justify-between'>
              <div className='flex items-center space-x-2'>
                <Checkbox
                  id='remember'
                  checked={rememberMe}
                  onCheckedChange={(checked) => setRememberMe(checked as boolean)}
                  className='border-gray-600 data-[state=checked]:bg-purple-600 data-[state=checked]:border-purple-600'
                />
                <label htmlFor='remember' className='text-sm text-gray-400'>
                  Remember me
                </label>
              </div>
              <Link
                href='/auth/forgot-password'
                className='text-sm text-purple-500 hover:text-purple-300 transition-colors'>
                Forgot Password?
              </Link>
            </div>
            <Button
              type='submit'
              disabled={loading}
              className='w-full bg-blue-900 h-12 cursor-pointer hover:bg-blue-900 duration-500 text-white font-medium py-3 rounded-sm'>
              {loading ? 'Signing in...' : 'Login'}
            </Button>
            <div className='relative'>
              <div className='absolute inset-0 flex items-center'>
                <div className='w-full border-t border-dotted border-gray-300'></div>
              </div>
              <div className='relative flex justify-center text-sm'>
                <span className='px-2 bg-gray-800 text-gray-400'>or</span>
              </div>
            </div>
            <Button
              type='button'
              onClick={handleFacebookSignIn}
              disabled={facebookLoading}
              variant='outline'
              className='w-full bg-transparent border-gray-600 text-blue-400 hover:bg-gray-700 font-medium py-3 h-12 rounded-lg transition-colors flex items-center justify-center gap-2'>
              <FaFacebook className='rounded-full' />
              <span className='text-gray-400'>
                {facebookLoading ? 'Signing in with Facebook...' : 'Login with Facebook'}
              </span>
            </Button>
            <Button
              type='button'
              onClick={handleGoogleSignIn}
              disabled={googleLoading}
              variant='outline'
              className='w-full bg-transparent border-gray-600 text-red-500 hover:bg-gray-700 font-medium py-3 h-12 rounded-lg transition-colors flex items-center justify-center gap-2'>
              <FaGoogle className='rounded-full' />
              <span className='text-gray-400'>{googleLoading ? 'Signing in with Google...' : 'Login with Google'}</span>
            </Button>
          </form>
        </div>
        <div className='text-center mt-6'>
          <p className='text-gray-400 text-sm'>
            Don't have an account?{' '}
            <Link href='/auth/register' className='text-blue-400 hover:text-blue-300 transition-colors'>
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
