'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'react-hot-toast';
import Sidebar from '../components/admincomponents/Sidebar';
import { Bell, LogOut, User } from 'lucide-react';

const ROLE_LABEL = { admin: 'Admin', leads: 'Leads Staff' };

export default function AdminLayout({ children }) {
  const router = useRouter();
  const [session, setSession] = useState(null);

  useEffect(() => {
    fetch('/api/auth/session')
      .then((res) => res.json())
      .then((data) => data?.data && setSession(data.data))
      .catch(() => {});
  }, []);

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    toast.success('Logged out');
    router.push('/login');
  };

  return (
    <div className='flex h-screen overflow-hidden bg-gradient-to-br from-gray-100 via-gray-50 to-gray-200'>
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className='flex-1 flex flex-col min-h-0'>
        {/* Top Navbar */}
        <header className='flex items-center justify-between bg-white/80 backdrop-blur-md shadow-md px-6 py-3 border-b border-gray-200 sticky top-0 z-40'>
          <h2 className='text-xl font-bold text-gray-800 tracking-wide'>
            Admin Dashboard
          </h2>

          <div className='flex items-center gap-4'>
            {/* Notifications */}
            <button className='relative p-2 rounded-full hover:bg-gray-100 transition'>
              <Bell className='h-5 w-5 text-gray-600' />
              <span className='absolute top-1 right-1 block h-2 w-2 bg-red-500 rounded-full shadow'></span>
            </button>

            {/* Profile */}
            <div
              className='flex items-center gap-2 px-3 py-1.5 bg-indigo-50 text-indigo-700 rounded-full'
              title={session?.email}
            >
              <User className='h-4 w-4' />
              <span className='text-sm font-medium'>
                {session ? ROLE_LABEL[session.role] || session.email : 'Admin'}
              </span>
            </div>

            {/* Logout */}
            <button
              onClick={handleLogout}
              className='p-2 rounded-full hover:bg-red-50 text-red-600 transition'
            >
              <LogOut className='h-5 w-5' />
            </button>
          </div>
        </header>

        {/* Page Content */}
        <main className='flex-1 p-6 overflow-y-auto'>
          <div className='bg-white/80 backdrop-blur-xl shadow-2xl rounded-2xl p-6 border border-gray-100 min-h-full animate-fadeIn'>
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
