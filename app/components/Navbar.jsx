'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Menu, X, Zap } from 'lucide-react';
import { FaCaretRight } from 'react-icons/fa';
import { Skeleton } from './Skeleton';

const BRAND = '#9E2A31';

// 'dost-xl-cng' and 'dostplusXL-on-road-price-in-hyderabad' are duplicate
// entries for the same vehicle (same title/image) — only show the one whose
// URL matches every other vehicle's naming convention.
const EXCLUDED_VEHICLE_KEYS = ['dost-xl-cng'];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [dropdownTimeout, setDropdownTimeout] = useState(null);
  const [selectedTab, setSelectedTab] = useState(0);
  const [mobileDropdown, setMobileDropdown] = useState(null);
  const [lcvModels, setLcvModels] = useState([]);
  const [electricModels, setElectricModels] = useState([]);
  const [lcvLoading, setLcvLoading] = useState(true);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    let cancelled = false;

    fetch('/api/vehicles')
      .then((res) => res.json())
      .then((data) => {
        if (cancelled || !Array.isArray(data.data)) return;

        const toModel = (v) => ({
          subName: v.title,
          thumbnail: v.image,
          link: `/${v.slug}`,
        });

        const vehicles = data.data.filter((v) => !EXCLUDED_VEHICLE_KEYS.includes(v.slug));
        setLcvModels(vehicles.filter((v) => (v.category || 'LCV') === 'LCV').map(toModel));
        setElectricModels(vehicles.filter((v) => v.category === 'Electric').map(toModel));
      })
      .catch(() => {
        // Falls through to the empty state below.
      })
      .finally(() => {
        if (!cancelled) setLcvLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const toggleMobileDropdown = (name) => {
    setMobileDropdown(mobileDropdown === name ? null : name);
  };

  const vehicleTabs = [
    { name: 'LCV', models: lcvModels },
    { name: 'Electric', models: electricModels },
  ];

  const navItems = [
    { name: 'Home', href: '/' },
    { name: 'Vehicles', href: '/vehicles', dropdown: 'vehicles' },
    { name: 'Compare', href: '/compare' },
    {
      name: 'Services',
      href: '/services',
      dropdown: [
        { name: 'Finance', href: '/finance' },
        { name: 'Insurance', href: '/insurance' },
      ],
    },
    {
      name: 'Outlets',
      href: '/outlets',
      dropdown: [
        { name: 'Showrooms', href: '/showrooms' },
        { name: 'Service Outlets', href: '/service-outlets' },
      ],
    },
    { name: 'About', href: '/about' },
    { name: 'Awards', href: '/awards' },
  ];

  const openWithIntent = (name) => {
    if (dropdownTimeout) clearTimeout(dropdownTimeout);
    setOpenDropdown(name);
  };

  const closeWithIntent = () => {
    const timeout = setTimeout(() => setOpenDropdown(null), 200);
    setDropdownTimeout(timeout);
  };

  return (
    <nav
      className={`sticky top-0 w-full z-50 bg-white transition-shadow duration-300 ${
        scrolled ? 'shadow-lg' : 'shadow-md'
      }`}
    >
      <div
        className={`container mx-auto flex items-center justify-between px-4 transition-all duration-300 ${
          scrolled ? 'py-2' : 'py-3 md:py-4'
        }`}
      >

        {/* Logo */}
        <Link href='/' className='flex items-center'>
          <Image
            src='/img/logo.webp'
            alt='Logo'
            width={150}
            height={40}
            className={`w-auto transition-all duration-300 ${scrolled ? 'h-7' : 'h-10'}`}
          />
        </Link>

        {/* Desktop Menu */}
        <div className='hidden md:flex space-x-8'>
          {navItems.map((item) => (
            <div
              key={item.name}
              className='relative'
              onMouseEnter={() => openWithIntent(item.name)}
              onMouseLeave={closeWithIntent}
            >
              <Link
                href={item.href}
                className='text-gray-700 hover:text-[#9E2A31] font-medium transition flex items-center gap-1 py-2'
              >
                {item.name}
                {item.dropdown && (
                  <ChevronDown
                    size={16}
                    className={`transition-transform duration-200 ${
                      openDropdown === item.name ? 'rotate-180' : ''
                    }`}
                  />
                )}
              </Link>

              {/* Regular Dropdown */}
              {Array.isArray(item.dropdown) && (
                <AnimatePresence>
                  {openDropdown === item.name && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.15 }}
                      className='absolute top-full left-0 mt-2 w-56 bg-white border border-gray-100 rounded-xl shadow-xl overflow-hidden z-50'
                    >
                      {item.dropdown.map((subItem) => (
                        <Link
                          key={subItem.name}
                          href={subItem.href}
                          className='block px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 hover:text-[#9E2A31] transition-colors'
                        >
                          {subItem.name}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              )}
            </div>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button className='md:hidden' onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Vehicles Mega Menu — anchored to the full nav bar, not the small trigger link,
          so its width/position never depends on magic offsets. */}
      <AnimatePresence>
        {openDropdown === 'Vehicles' && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            onMouseEnter={() => openWithIntent('Vehicles')}
            onMouseLeave={closeWithIntent}
            className='hidden md:block absolute top-full left-0 right-0 bg-white border-t border-gray-100 shadow-2xl z-40'
          >
            <div className='max-w-6xl mx-auto px-6 py-8'>
              <div className='flex flex-col md:flex-row gap-8'>

                {/* Tabs */}
                <div className='flex md:flex-col gap-2 md:w-52 w-full shrink-0'>
                  {vehicleTabs.map((tab, index) => (
                    <button
                      key={tab.name}
                      onClick={() => setSelectedTab(index)}
                      className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold whitespace-nowrap transition-all duration-200 ${
                        selectedTab === index
                          ? 'text-white shadow-md'
                          : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
                      }`}
                      style={selectedTab === index ? { backgroundColor: BRAND } : undefined}
                    >
                      {tab.name}
                      <FaCaretRight
                        className={selectedTab === index ? 'opacity-100' : 'opacity-30'}
                      />
                    </button>
                  ))}
                </div>

                {/* Vehicle Grid */}
                {vehicleTabs[selectedTab].models.length > 0 ? (
                  <div className='grid grid-cols-3 lg:grid-cols-5 gap-4 flex-1 max-h-[420px] overflow-y-auto pr-1'>
                    {vehicleTabs[selectedTab].models.map((vehicle, idx) => (
                      <Link key={idx} href={vehicle.link} className='group'>
                        <div className='rounded-2xl border border-gray-100 bg-gray-50 hover:bg-white hover:shadow-lg transition-all duration-200 overflow-hidden h-full flex flex-col'>
                          <div className='relative h-24 bg-white'>
                            <Image
                              src={vehicle.thumbnail}
                              alt={vehicle.subName}
                              fill
                              sizes='160px'
                              className='object-contain p-3 group-hover:scale-105 transition-transform duration-200'
                            />
                          </div>
                          <div className='px-3 py-2.5 border-t border-gray-100 mt-auto'>
                            <h5 className='font-semibold text-sm text-gray-800 truncate transition-colors'>
                              <span className='group-hover:text-[#9E2A31]'>{vehicle.subName}</span>
                            </h5>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                ) : selectedTab === 0 && lcvLoading ? (
                  <div className='grid grid-cols-3 lg:grid-cols-5 gap-4 flex-1'>
                    {[...Array(5)].map((_, i) => (
                      <div key={i} className='rounded-2xl border border-gray-100 overflow-hidden'>
                        <Skeleton className='h-24 rounded-none' />
                        <div className='p-2.5'>
                          <Skeleton className='h-4 w-3/4' />
                        </div>
                      </div>
                    ))}
                  </div>
                ) : selectedTab === 0 ? (
                  <div className='flex-1 flex items-center justify-center text-gray-400 text-sm py-16'>
                    No vehicles available right now.
                  </div>
                ) : (
                  <div className='flex-1 flex flex-col items-center justify-center text-center py-16'>
                    <Zap size={32} className='mb-3 text-gray-300' />
                    <p className='font-semibold text-gray-500'>Electric vehicles coming soon</p>
                    <p className='text-sm text-gray-400 mt-1'>
                      We&apos;ll showcase our electric lineup here as it launches.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MOBILE MENU */}
      {isOpen && (
        <div className='md:hidden border-t bg-white'>

          {navItems.map((item) => (
            <div key={item.name} className='border-b'>

              <button
                onClick={() => toggleMobileDropdown(item.name)}
                className='flex justify-between items-center w-full px-4 py-3 font-medium'
              >
                {item.name}
                {item.dropdown && <ChevronDown size={18} />}
              </button>

              {/* Services / Outlets */}
              {mobileDropdown === item.name &&
                Array.isArray(item.dropdown) && (
                  <div className='bg-gray-50'>
                    {item.dropdown.map((subItem) => (
                      <Link
                        key={subItem.name}
                        href={subItem.href}
                        className='block px-6 py-2 text-sm hover:text-[#9E2A31]'
                      >
                        {subItem.name}
                      </Link>
                    ))}
                  </div>
                )}

              {/* Vehicles */}
              {mobileDropdown === item.name && item.dropdown === 'vehicles' && (
                <div className='grid grid-cols-2 gap-4 p-4 bg-gray-50'>
                  {vehicleTabs.flatMap((tab) =>
                    tab.models.map((vehicle, i) => (
                      <Link key={i} href={vehicle.link}>
                        <div className='border border-gray-200 rounded-xl overflow-hidden bg-white text-center'>
                          <Image
                            src={vehicle.thumbnail}
                            alt={vehicle.subName}
                            width={120}
                            height={80}
                            className='h-16 mx-auto object-contain py-2'
                          />
                          <p className='text-xs font-semibold px-2 pb-2 border-t border-gray-100 pt-1.5'>
                            {vehicle.subName}
                          </p>
                        </div>
                      </Link>
                    ))
                  )}
                  {vehicleTabs.every((tab) => tab.models.length === 0) && (
                    <p className='col-span-2 text-center text-sm text-gray-400 py-6'>
                      No vehicles to show.
                    </p>
                  )}
                </div>
              )}

            </div>
          ))}

        </div>
      )}
    </nav>
  );
}
