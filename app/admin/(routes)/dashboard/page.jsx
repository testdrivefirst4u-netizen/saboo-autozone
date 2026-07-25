'use client';

import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import {
  Users,
  Phone,
  DollarSign,
  Shield,
  Wrench,
  Car,
  Truck,
  Mail,
  Loader2,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid,
} from 'recharts';
import { Skeleton } from '../../../components/Skeleton';

const STAT_CARDS = [
  { key: 'contact', label: 'Contact Enquiries', icon: Phone, color: '#0EA5E9' },
  { key: 'finance', label: 'Finance Applications', icon: DollarSign, color: '#22C55E' },
  { key: 'insurance', label: 'Insurance Requests', icon: Shield, color: '#F59E0B' },
  { key: 'service', label: 'Service Bookings', icon: Wrench, color: '#A855F7' },
  { key: 'onRoadPrice', label: 'On-Road Price Requests', icon: Car, color: '#9E2A31' },
];

const CHART_SERIES = [
  { key: 'contact', label: 'Contact', color: '#0EA5E9' },
  { key: 'finance', label: 'Finance', color: '#22C55E' },
  { key: 'insurance', label: 'Insurance', color: '#F59E0B' },
  { key: 'service', label: 'Service', color: '#A855F7' },
  { key: 'onRoadPrice', label: 'On-Road Price', color: '#9E2A31' },
];

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [sendingTest, setSendingTest] = useState(false);

  const sendTestEmail = async () => {
    setSendingTest(true);
    try {
      const res = await fetch('/api/test-email', { method: 'POST' });
      const data = await res.json().catch(() => ({}));
      if (res.ok) {
        toast.success(`Test email sent to ${data.sentTo}`);
      } else {
        toast.error(data.error || 'Failed to send test email');
      }
    } catch {
      toast.error('Network error sending test email');
    } finally {
      setSendingTest(false);
    }
  };

  useEffect(() => {
    fetch('/api/admin/dashboard-stats')
      .then((res) => res.json())
      .then((json) => {
        if (json.success) {
          setData(json);
        } else {
          setError(true);
        }
      })
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className='p-6 space-y-8'>
        <div>
          <Skeleton className='h-9 w-48 mb-2' />
          <Skeleton className='h-4 w-72' />
        </div>

        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4'>
          {[...Array(3)].map((_, i) => (
            <Skeleton key={i} className='h-32' />
          ))}
        </div>

        <div className='grid grid-cols-2 lg:grid-cols-5 gap-4'>
          {[...Array(5)].map((_, i) => (
            <Skeleton key={i} className='h-28' />
          ))}
        </div>

        <Skeleton className='h-96 w-full' />
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className='text-center py-24 text-red-500'>
        Couldn&apos;t load dashboard stats. Please refresh the page.
      </div>
    );
  }

  return (
    <div className='p-6 space-y-8'>
      <div className='flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4'>
        <div>
          <h1 className='text-3xl font-extrabold text-gray-900'>Dashboard</h1>
          <p className='text-gray-500 mt-1'>An overview of leads across every channel.</p>
        </div>
        <button
          onClick={sendTestEmail}
          disabled={sendingTest}
          className='inline-flex items-center gap-2 bg-white border border-gray-200 text-gray-700 px-4 py-2.5 rounded-lg font-semibold text-sm hover:border-gray-300 hover:bg-gray-50 disabled:opacity-50 transition shrink-0'
        >
          {sendingTest ? <Loader2 size={16} className='animate-spin' /> : <Mail size={16} />}
          {sendingTest ? 'Sending...' : 'Send Test Lead Email'}
        </button>
      </div>

      {/* Hero stats */}
      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4'>
        <div className='rounded-2xl bg-gradient-to-br from-[#2b0d0f] to-[#9E2A31] text-white p-6 shadow-lg'>
          <div className='flex items-center gap-3'>
            <div className='w-11 h-11 rounded-full bg-white/15 flex items-center justify-center'>
              <Users size={22} />
            </div>
            <span className='text-sm font-medium text-white/80'>Total Leads</span>
          </div>
          <p className='text-4xl font-extrabold mt-4'>{data.totalLeads.toLocaleString('en-IN')}</p>
          <p className='text-xs text-white/60 mt-1'>Across all enquiry types, all time</p>
        </div>

        <div className='rounded-2xl bg-white border border-gray-200 p-6 shadow-sm'>
          <div className='flex items-center gap-3'>
            <div className='w-11 h-11 rounded-full bg-gray-100 flex items-center justify-center'>
              <Truck size={22} className='text-gray-700' />
            </div>
            <span className='text-sm font-medium text-gray-500'>Vehicles in Catalog</span>
          </div>
          <p className='text-4xl font-extrabold mt-4 text-gray-900'>{data.totalVehicles}</p>
          <p className='text-xs text-gray-400 mt-1'>Published + drafts</p>
        </div>

        <div className='rounded-2xl bg-white border border-gray-200 p-6 shadow-sm'>
          <div className='flex items-center gap-3'>
            <div className='w-11 h-11 rounded-full bg-gray-100 flex items-center justify-center'>
              <Phone size={22} className='text-gray-700' />
            </div>
            <span className='text-sm font-medium text-gray-500'>Leads (last 14 days)</span>
          </div>
          <p className='text-4xl font-extrabold mt-4 text-gray-900'>
            {data.chartData.reduce(
              (sum, day) =>
                sum + day.contact + day.finance + day.insurance + day.service + day.onRoadPrice,
              0
            )}
          </p>
          <p className='text-xs text-gray-400 mt-1'>Trend shown below</p>
        </div>
      </div>

      {/* Per-type breakdown */}
      <div className='grid grid-cols-2 lg:grid-cols-5 gap-4'>
        {STAT_CARDS.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.key}
              className='rounded-2xl bg-white border border-gray-200 p-5 shadow-sm hover:shadow-md transition'
            >
              <div
                className='w-10 h-10 rounded-full flex items-center justify-center mb-3'
                style={{ backgroundColor: `${card.color}1A` }}
              >
                <Icon size={18} style={{ color: card.color }} />
              </div>
              <p className='text-2xl font-bold text-gray-900'>{data.counts[card.key] || 0}</p>
              <p className='text-xs text-gray-500 mt-1'>{card.label}</p>
            </div>
          );
        })}
      </div>

      {/* Chart */}
      <div className='rounded-2xl bg-white border border-gray-200 p-6 shadow-sm'>
        <h2 className='font-semibold text-lg text-gray-900 mb-1'>Leads — Last 14 Days</h2>
        <p className='text-sm text-gray-500 mb-6'>Broken down by enquiry type.</p>
        <div className='h-[320px]'>
          <ResponsiveContainer width='100%' height='100%'>
            <BarChart data={data.chartData}>
              <CartesianGrid strokeDasharray='3 3' vertical={false} stroke='#f0f0f0' />
              <XAxis dataKey='label' tick={{ fontSize: 12, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
              <YAxis allowDecimals={false} tick={{ fontSize: 12, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{ borderRadius: 12, border: '1px solid #e5e7eb', fontSize: 13 }}
              />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              {CHART_SERIES.map((series) => (
                <Bar
                  key={series.key}
                  dataKey={series.key}
                  name={series.label}
                  stackId='leads'
                  fill={series.color}
                  radius={series.key === 'onRoadPrice' ? [4, 4, 0, 0] : 0}
                />
              ))}
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent leads */}
      <div className='rounded-2xl bg-white border border-gray-200 shadow-sm overflow-hidden'>
        <div className='px-6 py-5 border-b border-gray-100'>
          <h2 className='font-semibold text-lg text-gray-900'>Recent Leads</h2>
          <p className='text-sm text-gray-500 mt-0.5'>Latest enquiries across every channel.</p>
        </div>

        {data.recentLeads.length === 0 ? (
          <div className='text-center py-12 text-gray-400 text-sm'>No leads yet.</div>
        ) : (
          <div className='overflow-x-auto'>
            <table className='w-full text-sm'>
              <thead className='bg-gray-50 text-gray-500 uppercase text-xs'>
                <tr>
                  <th className='text-left px-6 py-3'>Type</th>
                  <th className='text-left px-6 py-3'>Name</th>
                  <th className='text-left px-6 py-3'>Contact</th>
                  <th className='text-left px-6 py-3'>Date</th>
                </tr>
              </thead>
              <tbody className='divide-y divide-gray-100'>
                {data.recentLeads.map((lead, i) => (
                  <tr key={i} className='hover:bg-gray-50'>
                    <td className='px-6 py-3'>
                      <span className='px-2.5 py-1 rounded-full text-xs font-semibold bg-gray-100 text-gray-700'>
                        {lead.type}
                      </span>
                    </td>
                    <td className='px-6 py-3 font-medium text-gray-800'>{lead.name}</td>
                    <td className='px-6 py-3 text-gray-500'>{lead.contact}</td>
                    <td className='px-6 py-3 text-gray-500'>
                      {new Date(lead.createdAt).toLocaleString('en-IN', {
                        day: '2-digit',
                        month: 'short',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
