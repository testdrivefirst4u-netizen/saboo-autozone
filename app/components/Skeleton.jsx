// Reusable skeleton primitives — plain Tailwind `animate-pulse` blocks,
// matching the pattern already used in DataTable.jsx and BlogSection.jsx
// rather than pulling in an external skeleton library.

export function Skeleton({ className = '', style }) {
  return <div className={`animate-pulse bg-gray-200 rounded-lg ${className}`} style={style} />;
}

export function SkeletonText({ lines = 1, className = '' }) {
  return (
    <div className={`space-y-2 ${className}`}>
      {[...Array(lines)].map((_, i) => (
        <Skeleton key={i} className={`h-3.5 rounded ${i === lines - 1 && lines > 1 ? 'w-2/3' : 'w-full'}`} />
      ))}
    </div>
  );
}

export function SkeletonCard({ imageClassName = 'h-40' }) {
  return (
    <div className='rounded-2xl border border-gray-100 overflow-hidden bg-white'>
      <Skeleton className={`w-full rounded-none ${imageClassName}`} />
      <div className='p-4 space-y-3'>
        <Skeleton className='h-3 w-16' />
        <Skeleton className='h-4 w-full' />
        <Skeleton className='h-4 w-2/3' />
      </div>
    </div>
  );
}

export function SkeletonAvatar({ size = 40 }) {
  return <Skeleton className='rounded-full shrink-0' style={{ width: size, height: size }} />;
}

// Drop-in <tbody> replacement for admin list tables while data loads —
// keeps the real <thead> visible so the table shape doesn't shift once
// rows arrive.
export function SkeletonTableRows({ rows = 6, cols = 4 }) {
  return (
    <tbody className='divide-y divide-gray-100'>
      {[...Array(rows)].map((_, r) => (
        <tr key={r}>
          {[...Array(cols)].map((_, c) => (
            <td key={c} className='px-4 py-3'>
              <Skeleton className='h-4 w-full max-w-[160px]' />
            </td>
          ))}
        </tr>
      ))}
    </tbody>
  );
}
