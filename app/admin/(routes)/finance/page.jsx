'use client';
import DataTable from '../../../components/admincomponents/DataTable';

export default function FinancePage() {
  const columns = [
    { key: 'id', label: 'ID' },
    { key: 'name', label: 'Name' },
    { key: 'email', label: 'Email' },
    { key: 'number', label: 'Phone Number' },
    { key: 'outlet', label: 'Outlet' },
    { key: 'model', label: 'Model' },
    { key: 'amount', label: 'Amount' },
    { key: 'duration', label: 'Duration' },
    { key: 'message', label: 'Message' },
    { key: 'updatedAt', label: 'Date' },
  ];

  return (
    <DataTable
      title='💰 Finance Applications'
      subtitle='Track all customer service enquiries in one place'
      columns={columns}
      apiUrl='/api/Finance'
      fileName='Finance_Data'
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
