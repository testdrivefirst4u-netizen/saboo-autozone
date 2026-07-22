'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronDown,
  Menu,
  X,
  Zap,
  Home,
  Truck,
  Scale,
  Wrench,
  MapPin,
  Info,
  Award,
  Phone,
} from 'lucide-react';
import { FaCaretRight } from 'react-icons/fa';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Skeleton } from './Skeleton';

import 'swiper/css';

const BRAND = '#9E2A31';

const NAV_ICONS = {
  Home,
  Vehicles: Truck,
  Compare: Scale,
  Services: Wrench,
  Outlets: MapPin,
  About: Info,
  Awards: Award,
};

// 'dost-xl-cng' and 'dostplusXL-on-road-price-in-hyderabad' are duplicate
// entries for the same vehicle (same title/image) — only show the one whose
// URL matches every other vehicle's naming convention.
const EXCLUDED_VEHICLE_KEYS = ['dost-xl-cng'];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [dropdownTimeout, setDropdownTimeout] = useState(null);
  const [selectedTab, setSelectedTab] = useState(0);
  const [mobileVehicleTab, setMobileVehicleTab] = useState(0);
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
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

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
        <button
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          className='md:hidden w-10 h-10 rounded-full flex items-center justify-center text-gray-700 hover:bg-gray-100 active:scale-95 transition'
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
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

      {/* MOBILE MENU — slide-in drawer with backdrop */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setIsOpen(false)}
              className='md:hidden fixed inset-0 bg-black/50 backdrop-blur-sm z-40'
            />

            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              className='md:hidden fixed top-0 right-0 h-dvh w-[85%] max-w-sm bg-white z-50 shadow-2xl flex flex-col'
            >
              {/* Header */}
              <div className='flex items-center justify-between p-4 border-b border-gray-100 shrink-0'>
                <Image src='/img/logo.webp' alt='Logo' width={130} height={34} className='h-8 w-auto' />
                <button
                  onClick={() => setIsOpen(false)}
                  aria-label='Close menu'
                  className='w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition'
                >
                  <X size={18} />
                </button>
              </div>

              {/* Scrollable nav */}
              <div className='flex-1 overflow-y-auto px-3 py-3'>
                {navItems.map((item) => {
                  const Icon = NAV_ICONS[item.name];
                  const isExpandable = Boolean(item.dropdown);
                  const isExpanded = mobileDropdown === item.name;

                  return (
                    <div key={item.name} className='mb-1'>
                      <div
                        className={`flex items-center rounded-xl transition-colors ${
                          isExpanded ? 'bg-[#9E2A31]/5' : ''
                        }`}
                      >
                        <Link
                          href={item.href}
                          onClick={() => !isExpandable && setIsOpen(false)}
                          className='flex-1 flex items-center gap-3 px-3 py-3 text-gray-700 font-medium hover:text-[#9E2A31] transition-colors'
                        >
                          {Icon && <Icon size={18} className='text-gray-400 shrink-0' />}
                          {item.name}
                        </Link>
                        {isExpandable && (
                          <button
                            onClick={() => toggleMobileDropdown(item.name)}
                            aria-label={`Toggle ${item.name}`}
                            className='p-3 shrink-0'
                          >
                            <ChevronDown
                              size={18}
                              className={`transition-transform duration-200 ${
                                isExpanded ? 'rotate-180 text-[#9E2A31]' : 'text-gray-400'
                              }`}
                            />
                          </button>
                        )}
                      </div>

                      <AnimatePresence initial={false}>
                        {isExpanded && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className='overflow-hidden'
                          >
                            {/* Services / Outlets */}
                            {Array.isArray(item.dropdown) && (
                              <div className='pl-11 pr-3 pb-2 space-y-0.5'>
                                {item.dropdown.map((subItem) => (
                                  <Link
                                    key={subItem.name}
                                    href={subItem.href}
                                    onClick={() => setIsOpen(false)}
                                    className='block px-3 py-2.5 rounded-lg text-sm text-gray-600 hover:bg-gray-50 hover:text-[#9E2A31] transition-colors'
                                  >
                                    {subItem.name}
                                  </Link>
                                ))}
                              </div>
                            )}

                            {/* Vehicles */}
                            {item.dropdown === 'vehicles' && (
                              <div className='px-3 pb-3'>
                                {/* LCV / Electric tabs */}
                                <div className='flex gap-2 mb-3'>
                                  {vehicleTabs.map((tab, index) => (
                                    <button
                                      key={tab.name}
                                      type='button'
                                      onClick={() => setMobileVehicleTab(index)}
                                      className={`flex-1 flex items-center justify-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                                        mobileVehicleTab === index
                                          ? 'text-white shadow-md'
                                          : 'bg-gray-50 text-gray-600 border border-gray-200'
                                      }`}
                                      style={
                                        mobileVehicleTab === index
                                          ? { backgroundColor: BRAND }
                                          : undefined
                                      }
                                    >
                                      {tab.name === 'Electric' && <Zap size={14} />}
                                      {tab.name}
                                    </button>
                                  ))}
                                </div>

                                {/* Swipeable vehicle cards for the active tab */}
                                {vehicleTabs[mobileVehicleTab].models.length > 0 ? (
                                  <Swiper slidesPerView={2.3} spaceBetween={10} className='!pb-1'>
                                    {vehicleTabs[mobileVehicleTab].models.map((vehicle, i) => (
                                      <SwiperSlide key={i}>
                                        <Link
                                          href={vehicle.link}
                                          onClick={() => setIsOpen(false)}
                                          className='group'
                                        >
                                          <div className='rounded-2xl border border-gray-100 bg-white overflow-hidden shadow-sm'>
                                            <div className='relative h-20 bg-gray-50'>
                                              <Image
                                                src={vehicle.thumbnail}
                                                alt={vehicle.subName}
                                                fill
                                                sizes='140px'
                                                className='object-contain p-2'
                                              />
                                            </div>
                                            <div className='px-2.5 py-2 border-t border-gray-100'>
                                              <p className='text-xs font-semibold text-gray-800 truncate'>
                                                {vehicle.subName}
                                              </p>
                                            </div>
                                          </div>
                                        </Link>
                                      </SwiperSlide>
                                    ))}
                                  </Swiper>
                                ) : mobileVehicleTab === 0 && lcvLoading ? (
                                  <div className='flex gap-3'>
                                    {[...Array(3)].map((_, i) => (
                                      <div
                                        key={i}
                                        className='flex-1 rounded-2xl border border-gray-100 overflow-hidden'
                                      >
                                        <Skeleton className='h-20 rounded-none' />
                                        <div className='p-2'>
                                          <Skeleton className='h-3 w-3/4' />
                                        </div>
                                      </div>
                                    ))}
                                  </div>
                                ) : mobileVehicleTab === 0 ? (
                                  <p className='text-center text-sm text-gray-400 py-6'>
                                    No vehicles available right now.
                                  </p>
                                ) : (
                                  <div className='flex flex-col items-center text-center py-6'>
                                    <Zap size={24} className='mb-2 text-gray-300' />
                                    <p className='text-sm font-semibold text-gray-500'>
                                      Electric vehicles coming soon
                                    </p>
                                  </div>
                                )}
                              </div>
                            )}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>

              {/* Sticky call CTA */}
              <div className='shrink-0 border-t border-gray-100 p-4'>
                <a
                  href='tel:+919100255555'
                  className='flex items-center justify-center gap-2 w-full py-3 rounded-xl text-white font-semibold shadow-sm hover:opacity-90 transition'
                  style={{ backgroundColor: BRAND }}
                >
                  <Phone size={16} />
                  Call 91002 55555
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
}
