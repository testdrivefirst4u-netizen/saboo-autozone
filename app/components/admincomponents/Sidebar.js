'use client';
import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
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
  ShieldCheck,
  Users,
  Mail,
} from 'lucide-react';
import { toast } from 'react-toastify';

const BRAND = '#9E2A31';

// 'leads' role accounts only ever see the Leads group — enforced again
// (defense in depth) in middleware.js at the route level.
const ADMIN_ONLY_GROUPS = [
  {
    label: 'Overview',
    items: [{ name: 'Dashboard', icon: LayoutDashboard, path: '/admin/dashboard' }],
  },
  {
    label: 'Content',
    items: [
      { name: 'Banners', icon: GalleryHorizontalEnd, path: '/admin/banners' },
      { name: 'Vehicles', icon: Truck, path: '/admin/vehicles' },
      { name: 'Blogs', icon: Newspaper, path: '/admin/blogs' },
      { name: 'Popup', icon: Bell, path: '/admin/popup' },
    ],
  },
  {
    label: 'Marketing',
    items: [{ name: 'Campaigns', icon: Mail, path: '/admin/campaigns' }],
  },
];

const LEADS_GROUP = {
  label: 'Leads',
  items: [
    { name: 'On Road Price', icon: Car, path: '/admin/on-road-price' },
    { name: 'Service', icon: Wrench, path: '/admin/service' },
    { name: 'Insurance', icon: Shield, path: '/admin/insurance' },
    { name: 'Finance', icon: DollarSign, path: '/admin/finance' },
    { name: 'Contact-Us', icon: Phone, path: '/admin/contact' },
  ],
};

const TEAM_GROUP = {
  label: 'Team',
  items: [{ name: 'Users', icon: Users, path: '/admin/users' }],
};

export default function Sidebar() {
  const router = useRouter();
  const pathname = usePathname();
  const [role, setRole] = useState(undefined); // undefined = still loading

  useEffect(() => {
    fetch('/api/auth/session')
      .then((res) => res.json())
      .then((data) => setRole(data?.data?.role || 'leads'))
      .catch(() => setRole('leads'));
  }, []);

  const menuGroups =
    role === 'admin'
      ? [...ADMIN_ONLY_GROUPS, LEADS_GROUP, TEAM_GROUP]
      : role === 'leads'
      ? [LEADS_GROUP]
      : [];

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    toast.success('Logged out');
    router.push('/login');
  };

  const isItemActive = (path) =>
    path === '/admin/dashboard' ? pathname === path : pathname.startsWith(path);

  return (
    <aside className='hidden md:flex flex-col w-72 h-screen bg-gray-900 text-gray-300 shadow-xl border-r border-gray-800'>
      {/* Logo Header */}
      <div className='flex items-center justify-center p-6 border-b border-gray-800'>
        <div className='bg-white rounded-xl px-4 py-2.5'>
          <Image src='/img/logo.webp' width={160} height={44} alt='Logo' priority />
        </div>
      </div>

      {/* Admin badge */}
      <div className='px-6 pt-5 pb-1'>
        <div className='flex items-center gap-2 text-xs font-semibold text-gray-400'>
          <span
            className='w-6 h-6 rounded-full flex items-center justify-center shrink-0'
            style={{ backgroundColor: `${BRAND}26` }}
          >
            <ShieldCheck size={13} style={{ color: BRAND }} />
          </span>
          Admin Panel
        </div>
      </div>

      {/* Menu Items */}
      <nav className='flex-1 px-4 py-3 space-y-6 overflow-y-auto custom-scrollbar'>
        {role === undefined &&
          [...Array(3)].map((_, i) => (
            <div key={i} className='h-9 mx-3 rounded-xl bg-gray-800/70 animate-pulse' />
          ))}
        {menuGroups.map((group) => (
          <div key={group.label}>
            <p className='px-3 mb-1.5 text-[11px] font-bold uppercase tracking-widest text-gray-500'>
              {group.label}
            </p>
            <div className='space-y-1'>
              {group.items.map((item) => {
                const isActive = isItemActive(item.path);
                const Icon = item.icon;

                return (
                  <Link
                    key={item.name}
                    href={item.path}
                    className={`relative flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors duration-150 group ${
                      isActive ? 'shadow-md' : 'hover:bg-gray-800/70'
                    }`}
                    style={
                      isActive
                        ? { backgroundColor: BRAND, color: '#fff' }
                        : { color: '#d1d5db' }
                    }
                  >
                    {isActive && (
                      <motion.span
                        layoutId='admin-sidebar-active'
                        className='absolute -left-4 top-1/2 -translate-y-1/2 h-6 w-1 rounded-r-full'
                        style={{ backgroundColor: BRAND }}
                        transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      />
                    )}
                    <Icon
                      size={18}
                      className={isActive ? '' : 'text-gray-400 group-hover:text-white transition-colors'}
                    />
                    <span className={isActive ? '' : 'group-hover:text-white transition-colors'}>
                      {item.name}
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Logout Button */}
      <div className='p-4 border-t border-gray-800'>
        <button
          onClick={handleLogout}
          className='flex items-center gap-3 w-full px-4 py-2.5 rounded-xl text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-colors duration-150 font-medium text-sm'
        >
          <LogOut size={18} />
          Logout
        </button>
      </div>
    </aside>
  );
}
