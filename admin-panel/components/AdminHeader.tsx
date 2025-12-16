'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { logout } from '@/lib/auth';

export default function AdminHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const handleLogout = () => {
    logout();
  };

  const [navbarItems, setNavbarItems] = useState<any[]>([]);

  useEffect(() => {
    const fetchNavbarItems = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/navbar');
        if (res.ok) {
          const items = await res.json();
          setNavbarItems(items);
        } else {
          setNavbarItems([
            { id: 'home', name: 'Home', path: '/' },
            { id: 'products', name: 'Products', path: '/products' },
            { id: 'about', name: 'About', path: '/about' },
            { id: 'contact', name: 'Contact', path: '/contact' },
          ]);
        }
      } catch (e) {
        setNavbarItems([
          { id: 'home', name: 'Home', path: '/' },
          { id: 'products', name: 'Products', path: '/products' },
          { id: 'about', name: 'About', path: '/about' },
          { id: 'contact', name: 'Contact', path: '/contact' },
        ]);
      }
    };
    fetchNavbarItems();
  }, []);

  return (
    <header className="bg-white shadow">
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex">
           
            <div className="hidden md:ml-6 md:flex md:space-x-8">
              {/* Mobile menu button */}
              <button
                type="button"
                className="md:hidden inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                <span className="sr-only">Open main menu</span>
                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>

            <div className="hidden md:ml-4 md:flex md:flex-shrink-0 md:items-center">
              <div className="ml-3 relative">
                <div className="flex items-center">
                  <div className="h-8 w-8 rounded-full bg-indigo-500 flex items-center justify-center">
                    <span className="text-white text-sm font-medium">AD</span>
                  </div>
                  <span className="ml-2 text-sm font-medium text-gray-700 hidden lg:block">Admin User</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="md:hidden">
          <div className="pt-2 pb-3 space-y-1">
            {navbarItems.map((item) => (
              <Link
                key={item.id || item.name}
                href={item.path || '/'}
                className={`${
                  pathname === (item.path || '/')
                    ? 'bg-indigo-50 border-indigo-600 text-indigo-700'
                    : 'border-transparent text-gray-600 hover:bg-gray-50 hover:border-gray-300 hover:text-gray-800'
                } block pl-3 pr-4 py-2 border-l-4 text-base font-medium`}
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.name}
              </Link>
            ))}
            <button
              onClick={handleLogout}
              className="w-full text-left border-transparent text-gray-600 hover:bg-gray-50 hover:border-gray-300 hover:text-gray-800 block pl-3 pr-4 py-2 border-l-4 text-base font-medium"
            >
              Logout
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
