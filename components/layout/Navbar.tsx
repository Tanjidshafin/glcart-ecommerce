'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Search, Heart, ShoppingBag, Menu, X } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ImSpinner8 } from 'react-icons/im';
export function Navbar() {
  const { user, signOut, loading } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  return (
    <nav className='fixed top-0 left-0 right-0 z-50 bg-gray-900 text-white border-b border-gray-800'>
      <div className='max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='flex items-center justify-between h-16'>
          <div className='flex items-center space-x-2'>
            <div className='w-9 h-9 rounded-lg flex items-center justify-center'>
              <img src='/images/gldcart-logo.jpg' alt='GLD Cart Logo' className='w-full rounded-lg' />
            </div>
            <Link href='/' className='text-xl font-semibold text-white hover:text-yellow-400 transition-colors'>
              GldCart
            </Link>
          </div>
          <div className='hidden md:flex items-center space-x-8'>
            <Link href='/shop' className='text-gray-400 hover:text-white transition-colors'>
              Shop
            </Link>
            <Link href='/categories' className='text-gray-400 hover:text-white transition-colors'>
              Categories
            </Link>
            <Link href='/creators' className='text-gray-400 hover:text-white transition-colors'>
              Creators
            </Link>
            <Link href='/about' className='text-gray-400 hover:text-white transition-colors'>
              About
            </Link>
          </div>
          <div className='hidden md:flex items-center flex-1 max-w-md mx-8'>
            <div className='relative w-full'>
              <Search className='absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400' />
              <Input
                type='text'
                placeholder='Search products...'
                className='w-full rounded-full pl-10 bg-gray-900 border-gray-700 text-white placeholder-gray-400 focus:border-yellow-500'
              />
            </div>
          </div>
          <div className='flex items-center space-x-4'>
            <button className='p-2 text-gray-300 hover:text-white transition-colors'>
              <Heart className='h-5 w-5' />
            </button>
            <button className='p-2 text-gray-300 hover:text-white transition-colors relative'>
              <ShoppingBag className='h-5 w-5' />
              <span className='absolute -top-1 -right-1 bg-yellow-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center'>
                0
              </span>
            </button>
            {loading ? (
              <div className='relative h-8 w-8 flex items-center justify-center'>
                <ImSpinner8 className='h-5 w-5 animate-spin text-yellow-600' />
              </div>
            ) : user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant='ghost' className='relative h-8 w-8 rounded-full'>
                    <Avatar className='h-8 w-8'>
                      <AvatarImage src={user.avatar || '/placeholder.svg'} />
                      <AvatarFallback className='bg-yellow-600 text-white'>{user?.displayName}</AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className='w-56' align='end' forceMount>
                  <div className='flex items-center justify-start gap-2 p-2'>
                    <div className='flex flex-col space-y-1 leading-none'>
                      <p className='font-medium'>{user?.displayName}</p>
                      <p className='w-[200px] truncate text-sm text-muted-foreground'>{user.email}</p>
                    </div>
                  </div>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link href='/profile'>Profile</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href='/orders'>Orders</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href='/settings'>Settings</Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={signOut}>Log out</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Link href='/auth/login'>
                <Button
                  variant='outline'
                  size='sm'
                  className='border-yellow-600 text-yellow-600 hover:bg-yellow-600 hover:text-white bg-transparent'>
                  Login
                </Button>
              </Link>
            )}
            <button
              className='md:hidden p-2 text-gray-300 hover:text-white transition-colors'
              onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X className='h-5 w-5' /> : <Menu className='h-5 w-5' />}
            </button>
          </div>
        </div>
        {isMenuOpen && (
          <div className='md:hidden border-t border-gray-800'>
            <div className='px-2 pt-2 pb-3 space-y-1'>
              <div className='mb-4'>
                <div className='relative'>
                  <Search className='absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400' />
                  <Input
                    type='text'
                    placeholder='Search products...'
                    className='w-full pl-10 bg-gray-800 border-gray-700 text-white placeholder-gray-400'
                  />
                </div>
              </div>
              <Link
                href='/shop'
                className='block px-3 py-2 text-gray-300 hover:text-white transition-colors'
                onClick={() => setIsMenuOpen(false)}>
                Shop
              </Link>
              <Link
                href='/categories'
                className='block px-3 py-2 text-gray-300 hover:text-white transition-colors'
                onClick={() => setIsMenuOpen(false)}>
                Categories
              </Link>
              <Link
                href='/creators'
                className='block px-3 py-2 text-gray-300 hover:text-white transition-colors'
                onClick={() => setIsMenuOpen(false)}>
                Creators
              </Link>
              <Link
                href='/about'
                className='block px-3 py-2 text-gray-300 hover:text-white transition-colors'
                onClick={() => setIsMenuOpen(false)}>
                About
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
