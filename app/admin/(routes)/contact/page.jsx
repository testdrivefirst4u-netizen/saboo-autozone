'use client';
import DataTable from '../../../components/admincomponents/DataTable';

export default function ServicePage() {
  const columns = [
    { key: 'id', label: 'ID' },
    { key: 'name', label: 'Name' },
    { key: 'email', label: 'Email' },
    { key: 'number', label: 'Phone Number' },
    { key: 'updatedAt', label: 'Date' },
  ];

  return (
    <DataTable
      title='Contact'
      subtitle='Track all customer service enquiries in one place'
      columns={columns}
      apiUrl='/api/home'
      fileName='service-data'
      formatters={{
        updatedAt: (value) =>
          new Date(value).toLocaleDateString('en-IN', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
          }),
        time: (value) =>
          new Date(value).toLocaleTimeString('en-IN', {
            hour: '2-digit',
            minute: '2-digit',
            hour12: true,
          }),
      }}
    />
  );
}
