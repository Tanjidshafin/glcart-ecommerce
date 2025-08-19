import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { FaFacebookSquare, FaInstagram, FaYoutube, FaTwitter, FaGooglePlay, FaApple } from 'react-icons/fa';
import { FaArrowUp } from 'react-icons/fa6';
export function Footer() {
  return (
    <footer className='bg-gray-900 text-white'>
      <div className='max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12'>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8'>
          <div className='lg:col-span-2'>
            <div className='flex items-center space-x-2 mb-4'>
              <div className='w-9 h-9 rounded-lg flex items-center justify-center'>
                <img src='/images/gldcart-logo.jpg' alt='GLD Cart Logo' className='w-full rounded-lg' />
              </div>
              <span className='text-xl font-bold text-yellow-600'>Gldcart</span>
            </div>
            <p className='text-gray-400 pl-11 max-w-[350px] text-sm leading-relaxed'>
              Supporting ethical creators and sustainable shopping.
            </p>
          </div>
          <div>
            <h3 className='font-semibold text-white mb-4'>Shop</h3>
            <ul className='space-y-3'>
              <li>
                <Link href='/products' className='text-gray-400 hover:text-white transition-colors text-sm'>
                  All products
                </Link>
              </li>
              <li>
                <Link href='/creators' className='text-gray-400 hover:text-white transition-colors text-sm'>
                  Creators
                </Link>
              </li>
              <li>
                <Link href='/collections' className='text-gray-400 hover:text-white transition-colors text-sm'>
                  Collections
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className='font-semibold text-white mb-4'>Support</h3>
            <ul className='space-y-3'>
              <li>
                <Link href='/about' className='text-gray-400 hover:text-white transition-colors text-sm'>
                  About Us
                </Link>
              </li>
              <li>
                <Link href='/products' className='text-gray-400 hover:text-white transition-colors text-sm'>
                  Products
                </Link>
              </li>
              <li>
                <Link href='/help' className='text-gray-400 hover:text-white transition-colors text-sm'>
                  Help Center
                </Link>
              </li>
              <li>
                <Link href='/contact' className='text-gray-400 hover:text-white transition-colors text-sm'>
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className='font-semibold text-white mb-4'>Quick Links</h3>
            <ul className='space-y-3'>
              <li>
                <Link href='/track-order' className='text-gray-400 hover:text-white transition-colors text-sm'>
                  Track Order
                </Link>
              </li>
              <li>
                <Link href='/returns' className='text-gray-400 hover:text-white transition-colors text-sm'>
                  Returns
                </Link>
              </li>
              <li>
                <Link href='/shipping' className='text-gray-400 hover:text-white transition-colors text-sm'>
                  Shipping Info
                </Link>
              </li>
            </ul>
          </div>
          <div className='lg:col-span-1 ml-auto'>
            <h3 className='font-semibold text-white mb-4'>Get the App</h3>
            <div className='space-y-3'>
              <Button
                variant='outline'
                size='lg'
                className='justify-start border-gray-700 text-gray-300 hover:bg-gray-800 hover:text-white bg-transparent'
                asChild>
                <Link href='#' className='flex items-center space-x-2'>
                  <FaGooglePlay />
                  <span className='text-xs'>Get On PlayStore</span>
                </Link>
              </Button>
              <Button
                variant='outline'
                size='lg'
                className='justify-start border-gray-700 text-gray-300 hover:bg-gray-800 hover:text-white bg-transparent'
                asChild>
                <Link href='#' className='flex items-center space-x-2'>
                  <FaApple />
                  <span className='text-xs'>Get On AppStore</span>
                </Link>
              </Button>
            </div>
          </div>
        </div>
        <div className='border-t border-gray-800 mt-12 pt-8'>
          <div className='flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0'>
            <div className='flex flex-col items-start gap-2'>
              <span className='text-gray-200 text-sm mr-4'>Connect</span>
              <div className='flex gap-1'>
                <Button variant='ghost' size='sm' className='p-2 text-gray-200 hover:text-white'>
                  <FaFacebookSquare className='h-4 w-4' />
                </Button>
                <Button variant='ghost' size='sm' className='p-2 text-gray-200 hover:text-white'>
                  <FaInstagram className='h-4 w-4' />
                </Button>
                <Button variant='ghost' size='sm' className='p-2 text-gray-200 hover:text-white'>
                  <FaYoutube className='h-4 w-4' />
                </Button>
                <Button variant='ghost' size='sm' className='p-2 text-gray-200 hover:text-white'>
                  <FaTwitter className='h-4 w-4' />
                </Button>
              </div>
            </div>
            <div className='flex items-center space-x-1'>
              <Button
                size='lg'
                className='bg-yellow-600 rounded-3xl uppercase font-medium hover:bg-yellow-700 text-white'>
                Send A Message
              </Button>
              <Button size='lg' className='bg-yellow-600 rounded-3xl hover:bg-yellow-700 text-white'>
                Sign up
              </Button>
              <Button
                size='lg'
                className='w-8 h-8 bg-yellow-600 rounded-full hover:bg-yellow-700 flex items-center justify-center'>
                <FaArrowUp />
              </Button>
            </div>
          </div>
          <div className='mt-6 text-center'>
            <p className='text-gray-500 text-xs'>© 2025—Copyright All Rights Reserved</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
