'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import axios from 'axios';
import { RefreshCw } from 'lucide-react';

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

  /** ✅ Common error handler */
  const handleAuthError = (err) => {
    console.error(err);
    if (err.response?.status === 401) {
      alert('Session expired, please log in again');
      router.push('/login');
    } else {
      setError(true);
    }
  };

  /** ✅ Normal fetch */
  const fetchData = async (pageNum = 1, limit = pageSize) => {
    try {
      setLoading(true);
      setError(false);

      const res = await axios.get(`${apiUrl}?page=${pageNum}&limit=${limit}`);

      const newData = res.data.data || [];
      setData(newData);
      setHasMore(newData.length === limit);
    } catch (err) {
      handleAuthError(err);
    } finally {
      setLoading(false);
    }
  };

  /** ✅ Filter fetch (date range) */
  const fetchFilteredData = async () => {
    if (!startDate || !endDate) return;

    try {
      setLoading(true);
      setError(false);

      const res = await axios.get(apiUrl, { params: { startDate, endDate } });

      const filteredData = res.data.data || [];
      setData(filteredData);
      setHasMore(false); // filters usually don't paginate
    } catch (err) {
      handleAuthError(err);
    } finally {
      setLoading(false);
    }
  };

  /** ✅ Runs whenever page / filter changes */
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
    <div className='p-6 bg-gradient-to-br from-gray-50 via-gray-100 to-gray-200 '>
      {/* Header */}
      <div className='flex flex-col md:flex-row justify-between items-center mb-8'>
        <div>
          <h1 className='text-4xl font-extrabold text-gray-800 tracking-tight'>
            {title}
          </h1>
          <p className='text-gray-600 mt-1'>{subtitle}</p>
        </div>
        <div className='flex flex-wrap gap-2 mt-4 md:mt-0 items-center'>
          {/* ✅ Page Size Dropdown */}
          <select
            value={pageSize}
            onChange={(e) => {
              setPageSize(Number(e.target.value));
              setPage(1);
            }}
            className='border border-gray-300 rounded-lg px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-400'
          >
            <option value={10}>10 / page</option>
            <option value={20}>20 / page</option>
            <option value={30}>30 / page</option>
          </select>

          {/* Date Filters */}
          <input
            type='date'
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className='border border-gray-300 rounded-lg px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400'
          />
          <input
            type='date'
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            className='border border-gray-300 rounded-lg px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400'
          />

          <button
            onClick={handleApplyFilter}
            className='px-4 py-2 bg-indigo-600 text-white rounded-lg shadow hover:bg-indigo-500 transition'
          >
            Apply Filter
          </button>
          <button
            onClick={handleReset}
            className='px-4 py-2 bg-red-600 text-white rounded-lg shadow hover:bg-red-500 transition'
          >
            Reset
          </button>
          <button
            onClick={handleDownloadCSV}
            className='px-4 py-2 bg-green-600 text-white rounded-lg shadow hover:bg-green-500 transition'
          >
            Download CSV
          </button>
          <button
            onClick={handleRefresh}
            className='px-4 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-500 transition flex items-center gap-2'
          >
            <RefreshCw className={loading ? 'animate-spin' : ''} size={18} />
            Refresh
          </button>
        </div>
      </div>

      {/* Table */}
      <div className='overflow-x-auto shadow-2xl rounded-2xl border border-gray-200'>
        {loading && data.length === 0 ? (
          <div className='text-center py-10 text-lg animate-pulse'>
            Loading...
          </div>
        ) : error ? (
          <div className='text-center py-10 text-red-600 text-lg'>
            Something went wrong
          </div>
        ) : (
          <div className='max-h-[500px] overflow-y-auto'>
            <table className='table-auto w-full border-collapse'>
              <thead className='bg-gradient-to-r from-gray-800 to-gray-700 text-white text-sm sticky top-0 z-10'>
                <tr>
                  {columns.map((col) => (
                    <th key={col.key} className='p-3 text-left font-semibold'>
                      {col.label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className='text-sm'>
                {processedData.length > 0 ? (
                  processedData.map((row) => (
                    <tr
                      key={row.id}
                      className='border-b hover:bg-gray-100 transition duration-300'
                    >
                      {columns.map((col) => (
                        <td key={col.key} className='p-3 text-gray-700'>
                          {row[col.key]}
                        </td>
                      ))}
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan={columns.length}
                      className='text-center py-5 text-gray-500'
                    >
                      No data available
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
        <div className='flex justify-center items-center gap-4 mt-6'>
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1 || loading}
            className='px-4 py-2 bg-gray-600 text-white rounded-lg shadow hover:bg-gray-500 transition disabled:opacity-50'
          >
            Prev
          </button>
          <span className='font-semibold text-gray-700'>Page {page}</span>
          <button
            onClick={() => setPage((p) => p + 1)}
            disabled={!hasMore || loading}
            className='px-4 py-2 bg-gray-600 text-white rounded-lg shadow hover:bg-gray-500 transition disabled:opacity-50'
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}
