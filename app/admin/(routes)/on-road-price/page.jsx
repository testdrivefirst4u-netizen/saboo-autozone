'use client';
import DataTable from '../../../components/admincomponents/DataTable';

export default function onRoadPricePage() {
  const columns = [
    { key: 'id', label: 'ID' },
    { key: 'name', label: 'Name' },
    { key: 'email', label: 'Email' },
    { key: 'number', label: 'Phone Number' },
    { key: 'vehicle', label: 'Vehicle' },
    { key: 'outlet', label: 'Outlet' },
    { key: 'enquiry', label: 'Enquiry' },
    { key: 'updatedAt', label: 'Date' },
  ];

  return (
    <DataTable
      title='On-Road Price'
      subtitle='Track all customer service enquiries in one place'
      columns={columns}
      apiUrl='/api/getOnRoadPrice'
      fileName='onRoadPrice_Data'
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
