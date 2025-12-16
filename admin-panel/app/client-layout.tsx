'use client';

import { useState, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import AdminSidebar from '@/components/AdminSidebar';
import AdminHeader from '@/components/AdminHeader';
import { Toaster } from 'react-hot-toast';
import { isAuthenticated } from '@/lib/auth';

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    // Check if user is logged in using our authentication utility
    if (!isAuthenticated()) {
      router.push('/login');
    } else {
      setIsLoggedIn(true);
    }
    setLoading(false);
  }, [router]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50">
        <div className="text-lg text-gray-600">Loading...</div>
      </div>
    );
  }

  if (!isLoggedIn) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50">
        <div className="text-lg text-gray-600">Redirecting to login...</div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-gray-50">
      <AdminSidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <AdminHeader />
        <main className="flex-1 overflow-y-auto p-4 md:p-6 bg-gray-50">
          <div className="max-w-7xl mx-auto">
            <nav className="mb-4">
              <ol className="flex flex-wrap items-center text-sm text-gray-500">
                <li>
                  <Link href="/" className="hover:text-indigo-600">Dashboard</Link>
                </li>
                {pathname && pathname.split('/').filter(Boolean).length > 0 && (
                  <span className="mx-2 text-gray-400">/</span>
                )}
                {pathname && pathname.split('/').filter(Boolean).map((seg, idx, arr) => {
                  const href = '/' + arr.slice(0, idx + 1).join('/');
                  const label = seg.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
                  const isLast = idx === arr.length - 1;
                  return (
                    <li key={href} className="flex items-center">
                      {isLast ? (
                        <span className="text-gray-700">{label}</span>
                      ) : (
                        <Link href={href} className="hover:text-indigo-600">{label}</Link>
                      )}
                      {!isLast && <span className="mx-2 text-gray-400">/</span>}
                    </li>
                  );
                })}
              </ol>
            </nav>
            <Toaster position="top-right" />
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
