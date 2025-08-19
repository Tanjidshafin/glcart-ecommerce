import type React from 'react';
import type { Metadata } from 'next';
import { Poppins, Fira_Code } from 'next/font/google';
import './globals.css';
import { AuthProvider } from '@/contexts/AuthContext';
import { AuthErrorBoundary } from '@/components/auth/AuthErrorBoundary';
import { ConditionalLayout } from '@/components/layout/ConditionalLayout';
const sans = Poppins({
  subsets: ['latin'],
  variable: '--font-sans',
  weight: ['300', '400', '500', '600', '700'],
});

const mono = Fira_Code({
  subsets: ['latin'],
  variable: '--font-mono',
});

export const metadata: Metadata = {
  title: 'Gldcart',
  description: 'Your premium shopping experience',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='en' className={`${sans.variable} ${mono.variable}`}>
      <body className='font-sans bg-gray-900'>
        <AuthErrorBoundary>
          <AuthProvider>
            <ConditionalLayout>{children}</ConditionalLayout>
          </AuthProvider>
        </AuthErrorBoundary>
      </body>
    </html>
  );
}
