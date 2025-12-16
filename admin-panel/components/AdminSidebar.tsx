'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { logout } from '@/lib/auth';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiBarChart2, FiHome, FiShoppingBag, FiInfo, FiMail, FiMap, FiSettings, FiChevronLeft, FiChevronRight, FiLayers, FiMenu } from 'react-icons/fi';

export default function AdminSidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  const IconDashboard = <FiBarChart2 className="h-5 w-5" />;
  const IconHero = <FiHome className="h-5 w-5" />;
  const IconProducts = <FiShoppingBag className="h-5 w-5" />;
  const IconCategories = <FiLayers className="h-5 w-5" />;
  const IconAbout = <FiInfo className="h-5 w-5" />;
  const IconMessages = <FiMail className="h-5 w-5" />;
  const IconMap = <FiMap className="h-5 w-5" />;
  const IconNavbar = <FiMenu className="h-5 w-5" />;
  const IconSettings = <FiSettings className="h-5 w-5" />;

  const navigation = [
    { name: 'Dashboard', path: '/', icon: IconDashboard },
    { name: 'Hero Section', path: '/hero', icon: IconHero },
    { name: 'Products', path: '/products', icon: IconProducts },
    { name: 'Categories', path: '/categories', icon: IconCategories },
    { name: 'About Page', path: '/about', icon: IconAbout },
    { name: 'Contact Page', path: '/contact', icon: IconMap },
    { name: 'Messages', path: '/messages', icon: IconMessages },
    { name: 'Navbar', path: '/navbar', icon: IconNavbar },
    { name: 'Settings', path: '/settings', icon: IconSettings },
  ];

  const handleLogout = () => {
    logout();
  };

  const listVariants = {
    open: { transition: { staggerChildren: 0.06, delayChildren: 0.05 } },
    collapsed: { transition: { staggerChildren: 0.03, staggerDirection: -1 } },
  };
  const itemVariants = {
    open: { opacity: 1, y: 0 },
    collapsed: { opacity: 1, y: 0 },
  };
  return (
    <motion.aside
      className="hidden md:flex md:flex-col z-20 bg-white border-r border-gray-200 overflow-hidden"
      initial={false}
      layout
    >
      <div className="flex flex-col flex-grow pt-5 pb-4">
        <div className="flex items-center flex-shrink-0 px-4">
          <AnimatePresence initial={false} mode="wait">
            {!collapsed && (
              <motion.div
                key="logo"
                className="flex items-center"
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -8 }}
                transition={{ duration: 0.2 }}
              >
                <Image
                  src="/zipzip-logo.png"
                  alt="ZipZip Logo"
                  width={36}
                  height={36}
                 
                />
              </motion.div>
            )}
          </AnimatePresence>
          <button onClick={() => setCollapsed(!collapsed)} className="ml-auto inline-flex items-center justify-center rounded-md border border-gray-200 p-2 text-gray-700 hover:bg-gray-50">
            {collapsed ? <FiChevronRight className="h-5 w-5" /> : <FiChevronLeft className="h-5 w-5" />}
          </button>
        </div>
        <div className="mt-5 flex-grow flex flex-col">
          <motion.nav layout className={`flex-1 ${collapsed ? 'px-1' : 'px-3'} space-y-1`} variants={listVariants} animate={collapsed ? 'collapsed' : 'open'}>
            {navigation.map((item) => (
              <motion.div key={item.name} variants={itemVariants} layout>
              <Link
                key={item.name}
                href={item.path}
                className={`group flex items-center ${collapsed ? 'justify-center' : ''} px-3 py-3 text-base font-medium rounded-r transition-colors duration-150 ease-in-out ${
                  pathname.startsWith(item.path)
                    ? 'bg-indigo-50 border-l-4 border-indigo-600 text-indigo-700'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                <span className={`${collapsed ? '' : 'mr-3'} text-lg text-current`}>{item.icon}</span>
                <AnimatePresence initial={false} mode="wait">
                  {!collapsed && (
                    <motion.span
                      key={`${item.name}-label`}
                      initial={{ opacity: 0, x: -6 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -6 }}
                      transition={{ duration: 0.15 }}
                    >
                      {item.name}
                    </motion.span>
                  )}
                </AnimatePresence>
              </Link>
              </motion.div>
            ))}
          </motion.nav>
        </div>
        <div className={`flex-shrink-0 flex border-t border-gray-200 ${collapsed ? 'p-3 justify-center' : 'p-4'}`}>
          <button 
            onClick={handleLogout}
            className={`flex-shrink-0 ${collapsed ? '' : 'w-full'} group block`}
          >
            <div className="flex items-center">
              <div>
                <div className="h-8 w-8 rounded-full bg-indigo-500 flex items-center justify-center">
                  <span className="text-white text-sm font-medium">AD</span>
                </div>
              </div>
              <AnimatePresence initial={false} mode="wait">
                {!collapsed && (
                  <motion.div
                    key="user-meta"
                    className="ml-3"
                    initial={{ opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -6 }}
                    transition={{ duration: 0.2 }}
                  >
                    <p className="text-sm font-medium text-gray-700 group-hover:text-gray-900">Admin User</p>
                    <p className="text-xs font-medium text-gray-500 group-hover:text-gray-700">Sign out</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </button>
        </div>
      </div>
    </motion.aside>
  );
}
