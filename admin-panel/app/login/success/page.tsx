'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function LoginSuccess() {
  const router = useRouter();

  useEffect(() => {
    // Redirect to dashboard after 2 seconds
    const timer = setTimeout(() => {
      router.push('/');
    }, 2000);

    return () => clearTimeout(timer);
  }, [router]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-emerald-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 bg-white p-8 rounded-xl shadow-xl text-center">
        <div className="flex justify-center">
          <div className="mx-auto h-24 w-24 rounded-full bg-green-100 flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
        </div>
        <h1 className="mt-6 text-center text-3xl font-extrabold text-gray-900">Login Successful!</h1>
        <p className="mt-2 text-center text-sm text-gray-600">
          Welcome to the ZipZip Admin Portal. Redirecting to dashboard...
        </p>
        <div className="mt-8">
          <div className="animate-pulse flex justify-center">
            <div className="rounded-full h-4 w-4 bg-green-500 mr-1"></div>
            <div className="rounded-full h-4 w-4 bg-green-500 mr-1 animate-delay-200"></div>
            <div className="rounded-full h-4 w-4 bg-green-500 animate-delay-500"></div>
          </div>
        </div>
      </div>
    </div>
  );
}