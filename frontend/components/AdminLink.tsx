'use client';

import Link from 'next/link';

export default function AdminLink() {
  // In a real application, you would check if the user is an admin
  const isAdmin = true; // This is just for demonstration

  if (!isAdmin) {
    return null;
  }

  return (
    <div className="mt-8 pt-8 border-t border-gray-200">
      <Link 
        href="/admin" 
        className="text-indigo-600 hover:text-indigo-800 text-sm font-medium"
      >
        Admin Panel
      </Link>
    </div>
  );
}