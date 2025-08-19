'use client';

import type React from 'react';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { useAuth } from '@/hooks/useAuth';
import { ShoppingCart, User, Mail, Phone, Lock } from 'lucide-react';

export function RegisterForm() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phoneNumber: '',
    password: '',
    confirmPassword: '',
  });
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [facebookLoading, setFacebookLoading] = useState(false);
  const [error, setError] = useState('');
  const [termsAccepted, setTermsAccepted] = useState(false);
  const { signUp, signInWithGoogle } = useAuth();
  const router = useRouter();
  const calculatePasswordStrength = (password: string) => {
    let strength = 0;
    if (password.length >= 8) strength += 25;
    if (/[a-z]/.test(password)) strength += 25;
    if (/[A-Z]/.test(password)) strength += 25;
    if (/[0-9]/.test(password) || /[^A-Za-z0-9]/.test(password)) strength += 25;
    return strength;
  };
  const passwordStrength = calculatePasswordStrength(formData.password);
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
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      setLoading(false);
      return;
    }
    if (formData.password.length < 8) {
      setError('Password must be at least 8 characters');
      setLoading(false);
      return;
    }

    try {
      await signUp(formData.email, formData.password, formData.fullName, formData.phoneNumber);
      router.push('/auth/onboarding');
    } catch (error: any) {
      setError(error.message || 'Failed to create account');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignUp = async () => {
    setGoogleLoading(true);
    setError('');

    try {
      await signInWithGoogle();
      router.push('/auth/onboarding');
    } catch (error: any) {
      setError(error.message || 'Failed to sign up with Google');
    } finally {
      setGoogleLoading(false);
    }
  };

  const handleFacebookSignUp = async () => {
    setFacebookLoading(true);
    setError('');
    setFacebookLoading(false);
  };

  return (
    <div className='min-h-screen bg-gray-900 flex items-center justify-center p-4'>
      <div className='w-full max-w-md'>
        <div className='flex justify-center mb-4'>
          <div className='w-14 h-14 rounded-lg flex items-center justify-center'>
            <img src='/images/gldcart-logo.jpg' alt='GLD Cart Logo' className='w-full rounded-2xl' />
          </div>
        </div>
        <div className='text-center mb-8'>
          <h1 className='text-3xl font-medium text-gray-400 mb-2'>Welcome Back to Gldcart</h1>
          <p className='text-gray-400 text-sm'>
            Create your Gldcart account

          </p>
        </div>
        <div className='bg-gray-800 rounded-2xl p-6 border border-gray-400'>
          <form onSubmit={handleSubmit} className='space-y-4'>
            {error && (
              <div className='bg-red-500/10 border border-red-500/20 rounded-lg p-3'>
                <p className='text-red-400 text-sm'>{error}</p>
              </div>
            )}
            <div>
              <label htmlFor='fullName' className='block text-sm text-gray-300 mb-2'>
                Full Name
              </label>
              <div className='relative'>
                <User className='absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400' />
                <Input
                  id='fullName'
                  name='fullName'
                  type='text'
                  placeholder='Enter your full Name'
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                  className='bg-slate-600/50 border-slate-500 text-white placeholder:text-gray-400 focus:border-slate-400 focus:ring-0 h-11 pl-10 rounded-lg'
                />
              </div>
            </div>
            <div>
              <label htmlFor='email' className='block text-sm text-gray-300 mb-2'>
                Email
              </label>
              <div className='relative'>
                <Mail className='absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400' />
                <Input
                  id='email'
                  name='email'
                  type='email'
                  placeholder='Enter your email'
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className='bg-slate-600/50 border-slate-500 text-white placeholder:text-gray-400 focus:border-slate-400 focus:ring-0 h-11 pl-10 rounded-lg'
                />
              </div>
            </div>
            <div>
              <label htmlFor='phoneNumber' className='block text-sm text-gray-300 mb-2'>
                Phone Number
              </label>
              <div className='relative'>
                <Phone className='absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400' />
                <Input
                  id='phoneNumber'
                  name='phoneNumber'
                  type='tel'
                  placeholder='Enter your Phone Number'
                  value={formData.phoneNumber}
                  onChange={handleChange}
                  className='bg-slate-600/50 border-slate-500 text-white placeholder:text-gray-400 focus:border-slate-400 focus:ring-0 h-11 pl-10 rounded-lg'
                />
              </div>
            </div>
            <div>
              <label htmlFor='password' className='block text-sm text-gray-300 mb-2'>
                Password
              </label>
              <div className='relative'>
                <Lock className='absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400' />
                <Input
                  id='password'
                  name='password'
                  type='password'
                  placeholder='Minimum 6 characters'
                  value={formData.password}
                  onChange={handleChange}
                  required
                  className='bg-slate-600/50 border-slate-500 text-white placeholder:text-gray-400 focus:border-slate-400 focus:ring-0 h-11 pl-10 rounded-lg'
                />
              </div>
            </div>
            <div className='mb-2'>
              <div className='flex'>
                <div className={`h-2 flex-1 rounded-l ${passwordStrength >= 25 ? 'bg-red-500' : 'bg-gray-600'}`} />
                <div className={`h-2 flex-1 ${passwordStrength >= 50 ? 'bg-yellow-500' : 'bg-gray-600'}`} />
                <div className={`h-2 flex-1 ${passwordStrength >= 75 ? 'bg-blue-500' : 'bg-gray-600'}`} />
                <div className={`h-2 flex-1 rounded-r ${passwordStrength >= 100 ? 'bg-green-500' : 'bg-gray-600'}`} />
              </div>
              <p className='text-xs text-gray-400 mt-2'>Password strength</p>
            </div>
            <div>
              <label htmlFor='confirmPassword' className='block text-sm text-gray-300 mb-2'>
                Confirm Password
              </label>
              <div className='relative'>
                <Lock className='absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400' />
                <Input
                  id='confirmPassword'
                  name='confirmPassword'
                  type='password'
                  placeholder='Confirm your password'
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  required
                  className='bg-slate-600/50 border-slate-500 text-white placeholder:text-gray-400 focus:border-slate-400 focus:ring-0 h-11 pl-10 rounded-lg'
                />
              </div>
            </div>
            <div className='flex items-start space-x-2 pt-2'>
              <Checkbox
                id='terms'
                checked={termsAccepted}
                onCheckedChange={(checked) => setTermsAccepted(checked as boolean)}
                className='border-gray-500 data-[state=checked]:bg-blue-600 data-[state=checked]:border-blue-600 mt-0.5'
              />
              <label htmlFor='terms' className='text-sm text-gray-500 leading-relaxed'>
                I agree to Gldcart{' '}
                <Link href='/terms' className='text-blue-400 hover:underline'>
                  Terms
                </Link>{' '}
                and{' '}
                <Link href='/privacy' className='text-blue-400 hover:underline'>
                  Privacy Policy
                </Link>
              </label>
            </div>
            <div className='pt-4'>
              <Button
                type='submit'
                disabled={loading || !termsAccepted}
                className='w-full bg-blue-800 hover:bg-blue-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white font-medium h-11 rounded-lg transition-colors'>
                {loading ? 'Creating account...' : 'Login'}
              </Button>
            </div>
            <Button
              type='button'
              onClick={handleFacebookSignUp}
              disabled={facebookLoading}
              variant='outline'
              className='w-full bg-transparent border-slate-500 text-gray-300 hover:text-white hover:bg-slate-600 font-medium h-11 rounded-lg transition-colors flex items-center justify-center gap-2'>
              <svg className='w-4 h-4' viewBox='0 0 24 24' fill='currentColor'>
                <path
                  d='M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z'
                  fill='#1877F2'
                />
              </svg>
              {facebookLoading ? 'Signing up...' : 'Login with Facebook'}
            </Button>
            <Button
              type='button'
              onClick={handleGoogleSignUp}
              disabled={googleLoading}
              variant='outline'
              className='w-full bg-transparent border-slate-500 text-gray-300 hover:text-white hover:bg-slate-600 font-medium h-11 rounded-lg transition-colors flex items-center justify-center gap-2'>
              <svg className='w-4 h-4' viewBox='0 0 24 24'>
                <path
                  d='M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z'
                  fill='#4285F4'
                />
                <path
                  d='M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z'
                  fill='#34A853'
                />
                <path
                  d='M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z'
                  fill='#FBBC05'
                />
                <path
                  d='M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z'
                  fill='#EA4335'
                />
              </svg>
              {googleLoading ? 'Signing up...' : 'Login with Google'}
            </Button>
          </form>
        </div>

        <div className='text-center mt-6'>
          <p className='text-gray-500 text-sm'>
            Already have an account?{' '}
            <Link href='/auth/login' className='text-blue-400 hover:text-blue-300 transition-colors'>
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
