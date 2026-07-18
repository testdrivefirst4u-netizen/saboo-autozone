'use client';
import DataTable from '../../../components/admincomponents/DataTable';

export default function ServicePage() {
  const columns = [
    { key: 'id', label: 'ID' },
    { key: 'name', label: 'Name' },
    { key: 'email', label: 'Email' },
    { key: 'number', label: 'Phone Number' },
    { key: 'vehicle', label: 'Vehicle' },
    { key: 'outlet', label: 'Outlet' },
    { key: 'pick_up', label: 'Pick Up' },
    { key: 'updatedAt', label: 'Date' },
  ];

  return (
    <DataTable
      title='🛠 Service Records'
      subtitle='Track all customer service enquiries in one place'
      columns={columns}
      apiUrl='/api/service'
      fileName='service-data'
      formatters={{
        updatedAt: (value) =>
          new Date(value).toLocaleDateString('en-IN', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
          }),
      }}
    />
  );
}
