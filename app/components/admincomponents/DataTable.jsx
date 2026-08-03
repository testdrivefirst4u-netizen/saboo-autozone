'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  RefreshCw,
  Download,
  RotateCcw,
  CalendarRange,
  Inbox,
  ChevronLeft,
  ChevronRight,
  AlertTriangle,
} from 'lucide-react';

const BRAND = '#9E2A31';

export default function DataTable({
  title = 'Records',
  subtitle = 'Track all records in one place',
  columns,
  apiUrl,
  fileName = 'data',
  formatters = {},
}) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [data, setData] = useState([]);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [hasMore, setHasMore] = useState(true);
  const [isFilterActive, setIsFilterActive] = useState(false);

  const router = useRouter();

  /** Common error handler */
  const handleAuthError = (err) => {
    console.error(err);
    if (err.response?.status === 401) {
      alert('Session expired, please log in again');
      router.push('/login');
    } else {
      setError(true);
    }
  };

  // fetch() doesn't reject on non-2xx responses the way axios does, so this
  // replicates the { response: { status } } shape handleAuthError expects.
  const fetchJson = async (url) => {
    const res = await fetch(url);
    if (!res.ok) {
      const error = new Error(`Request failed with status ${res.status}`);
      error.response = { status: res.status };
      throw error;
    }
    return res.json();
  };

  /** Normal fetch */
  const fetchData = async (pageNum = 1, limit = pageSize) => {
    try {
      setLoading(true);
      setError(false);

      const json = await fetchJson(`${apiUrl}?page=${pageNum}&limit=${limit}`);

      const newData = json.data || [];
      setData(newData);
      setHasMore(newData.length === limit);
    } catch (err) {
      handleAuthError(err);
    } finally {
      setLoading(false);
    }
  };

  /** Filter fetch (date range) */
  const fetchFilteredData = async () => {
    if (!startDate || !endDate) return;

    try {
      setLoading(true);
      setError(false);

      const params = new URLSearchParams({ startDate, endDate });
      const json = await fetchJson(`${apiUrl}?${params}`);

      const filteredData = json.data || [];
      setData(filteredData);
      setHasMore(false); // filters usually don't paginate
    } catch (err) {
      handleAuthError(err);
    } finally {
      setLoading(false);
    }
  };

  /** Runs whenever page / filter changes */
  useEffect(() => {
    if (isFilterActive) {
      fetchFilteredData();
    } else {
      fetchData(page, pageSize);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, pageSize, isFilterActive]);

  /** Apply filter */
  const handleApplyFilter = () => {
    if (!startDate || !endDate) return;
    setPage(1);
    setIsFilterActive(true);
  };

  /** Reset filter */
  const handleReset = () => {
    setStartDate('');
    setEndDate('');
    setPage(1);
    setIsFilterActive(false);
    setHasMore(true);
    fetchData(1, pageSize);
  };

  /** Refresh */
  const handleRefresh = () => {
    if (isFilterActive) {
      fetchFilteredData();
    } else {
      fetchData(page, pageSize);
    }
  };

  /** CSV Export */
  const handleDownloadCSV = () => {
    const csvHeaders = columns.map((col) => col.label).join(',');
    const csvRows = data
      .map((row, index) => {
        const processedRow = {
          ...row,
          id: (page - 1) * pageSize + index + 1,
        };
        for (const key in formatters) {
          if (processedRow[key]) {
            processedRow[key] = formatters[key](processedRow[key]);
          }
        }
        return columns
          .map((col) => `"${processedRow[col.key] || ''}"`)
          .join(',');
      })
      .join('\n');

    const csv = `${csvHeaders}\n${csvRows}`;
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${fileName}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  /** Apply formatters */
  const processedData = data.map((item, index) => {
    let row = {
      ...item,
      id: (page - 1) * pageSize + index + 1,
    };
    for (const key in formatters) {
      if (row[key]) {
        row[key] = formatters[key](row[key]);
      }
    }
    return row;
  });

  return (
    <div>
      {/* Header */}
      <div className='flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6'>
        <div>
          <h1 className='text-2xl font-extrabold text-gray-900'>{title}</h1>
          <p className='text-gray-500 mt-1 text-sm'>{subtitle}</p>
        </div>

        <div className='flex flex-wrap items-center gap-2'>
          <select
            value={pageSize}
            onChange={(e) => {
              setPageSize(Number(e.target.value));
              setPage(1);
            }}
            className='border border-gray-200 rounded-lg px-3 py-2 text-sm bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#9E2A31]/30 transition'
          >
            <option value={10}>10 / page</option>
            <option value={20}>20 / page</option>
            <option value={30}>30 / page</option>
          </select>

          <div className='flex items-center gap-1.5 bg-white border border-gray-200 rounded-lg pl-3 pr-2 py-1.5'>
            <CalendarRange size={14} className='text-gray-400 shrink-0' />
            <input
              type='date'
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className='text-sm text-gray-700 focus:outline-none w-[120px]'
            />
            <span className='text-gray-300'>–</span>
            <input
              type='date'
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className='text-sm text-gray-700 focus:outline-none w-[120px]'
            />
          </div>

          <button
            onClick={handleApplyFilter}
            className='px-3.5 py-2 rounded-lg text-sm font-semibold text-white shadow-sm hover:opacity-90 transition'
            style={{ backgroundColor: BRAND }}
          >
            Apply
          </button>
          <button
            onClick={handleReset}
            className='inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-semibold border border-gray-200 text-gray-600 hover:bg-gray-50 transition'
          >
            <RotateCcw size={14} />
            Reset
          </button>
          <button
            onClick={handleDownloadCSV}
            className='inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-semibold bg-green-600 text-white hover:bg-green-700 shadow-sm transition'
          >
            <Download size={14} />
            CSV
          </button>
          <button
            onClick={handleRefresh}
            className='inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-semibold border border-gray-200 text-gray-600 hover:bg-gray-50 transition'
          >
            <RefreshCw className={loading ? 'animate-spin' : ''} size={14} />
            Refresh
          </button>
        </div>
      </div>

      {/* Table */}
      <div className='bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden'>
        {loading && data.length === 0 ? (
          <div className='p-4 space-y-3'>
            {[...Array(6)].map((_, i) => (
              <div key={i} className='h-9 bg-gray-100 rounded-lg animate-pulse' />
            ))}
          </div>
        ) : error ? (
          <div className='flex flex-col items-center justify-center py-16 text-gray-400'>
            <AlertTriangle size={28} className='mb-3 text-red-300' />
            <p className='font-medium text-gray-500'>Something went wrong</p>
            <p className='text-sm mt-1'>Please try refreshing.</p>
          </div>
        ) : (
          <div className='max-h-[560px] overflow-auto'>
            <table className='w-full text-sm border-collapse'>
              <thead className='bg-gray-50 text-gray-500 uppercase text-xs sticky top-0 z-10 border-b border-gray-200'>
                <tr>
                  {columns.map((col) => (
                    <th key={col.key} className='px-4 py-3 text-left font-semibold whitespace-nowrap'>
                      {col.label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className='divide-y divide-gray-100'>
                {processedData.length > 0 ? (
                  processedData.map((row) => (
                    <tr key={row.id} className='hover:bg-[#9E2A31]/[0.04] transition-colors'>
                      {columns.map((col) => (
                        <td key={col.key} className='px-4 py-3 text-gray-700 align-top'>
                          {row[col.key] || <span className='text-gray-300'>—</span>}
                        </td>
                      ))}
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={columns.length} className='py-16'>
                      <div className='flex flex-col items-center justify-center text-gray-400'>
                        <Inbox size={28} className='mb-3 text-gray-300' />
                        <p className='font-medium text-gray-500'>No records found</p>
                        <p className='text-sm mt-1'>
                          {isFilterActive
                            ? 'Try a different date range.'
                            : 'New enquiries will show up here.'}
                        </p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Pagination */}
      {!isFilterActive && (
        <div className='flex justify-center items-center gap-3 mt-5'>
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1 || loading}
            aria-label='Previous page'
            className='w-9 h-9 rounded-full border border-gray-200 bg-white flex items-center justify-center text-gray-600 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition'
          >
            <ChevronLeft size={16} />
          </button>
          <span className='text-sm font-medium text-gray-600 bg-gray-50 border border-gray-200 rounded-full px-4 py-1.5'>
            Page {page}
          </span>
          <button
            onClick={() => setPage((p) => p + 1)}
            disabled={!hasMore || loading}
            aria-label='Next page'
            className='w-9 h-9 rounded-full border border-gray-200 bg-white flex items-center justify-center text-gray-600 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition'
          >
            <ChevronRight size={16} />
          </button>
        </div>
      )}
    </div>
  );
}
