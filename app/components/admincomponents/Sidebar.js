'use client';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  Phone,
  Bell,
  Shield,
  DollarSign,
  Car,
  LogOut,
  Wrench,
  Truck,
  Newspaper,
  GalleryHorizontalEnd,
} from 'lucide-react';
import { toast } from 'react-toastify';

const menuItems = [
  { name: 'Dashboard', icon: LayoutDashboard, path: '/admin/dashboard' },
  { name: 'Banners', icon: GalleryHorizontalEnd, path: '/admin/banners' },
  { name: 'Vehicles', icon: Truck, path: '/admin/vehicles' },
  { name: 'Blogs', icon: Newspaper, path: '/admin/blogs' },
  { name: 'Popup', icon: Bell, path: '/admin/popup' },
  { name: 'On Road Price', icon: Car, path: '/admin/on-road-price' },
  { name: 'Service', icon: Wrench, path: '/admin/service' },
  { name: 'Insurance', icon: Shield, path: '/admin/insurance' },
  { name: 'Finance', icon: DollarSign, path: '/admin/finance' },
  { name: 'Contact-Us', icon: Phone, path: '/admin/contact' },
];

export default function Sidebar() {
  const router = useRouter();
  const pathname = usePathname();

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    toast.success('Logged out');
    router.push('/login');
  };

  return (
    <aside className='hidden md:flex flex-col w-72 h-screen bg-gray-800 text-gray-200 shadow-lg'>
      {/* Logo Header */}
      <div className='flex items-center justify-center p-6 border-b border-gray-700'>
        <Image
          src='/img/logo.webp'
          width={180}
          height={50}
          alt='Logo'
          priority
        />
      </div>

      {/* Menu Items */}
      <nav className='flex-1 p-4 space-y-1 overflow-y-auto custom-scrollbar'>
        {menuItems.map((item) => {
          const isActive =
            item.path === '/admin/dashboard'
              ? pathname === item.path
              : pathname.startsWith(item.path);
          const Icon = item.icon;

          return (
            <Link
              key={item.name}
              href={item.path}
              className={`flex items-center gap-4 px-4 py-3 rounded-lg text-base font-medium transition-colors duration-200 ${
                isActive
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'hover:bg-gray-700 text-gray-300'
              }`}
            >
              <Icon size={20} />
              <span>{item.name}</span>
            </Link>
          );
        })}
      </nav>

      {/* Logout Button */}
      <div className='p-4 border-t border-gray-700'>
        <button
          onClick={handleLogout}
          className='flex items-center gap-3 w-full px-4 py-3 rounded-lg text-red-400 hover:bg-red-600 hover:text-white transition-colors duration-200 font-semibold'
        >
          <LogOut size={20} />
          Logout
        </button>
      </div>
    </aside>
  );
}
