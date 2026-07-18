'use client';
import DataTable from '../../../components/admincomponents/DataTable';

export default function InsurancePage() {
  const columns = [
    { key: 'id', label: 'ID' },
    { key: 'name', label: 'Name' },
    { key: 'Registration_Number', label: 'Registration Number' },
    { key: 'Registration_Year', label: 'Registration Year' },
    { key: 'email', label: 'Email' },
    { key: 'phone', label: 'Phone Number' },
    { key: 'Policy_Number', label: 'Policy Number' },
    { key: 'model', label: 'Vehicle Model' },
    { key: 'Insurance_Company', label: 'Insurance Company' },
    { key: 'Insurance_Expiry_Date', label: 'Expiry Date' },
    { key: 'Claim', label: 'Claim Status' },
    { key: 'updatedAt', label: 'Updated At' },
  ];

  return (
    <DataTable
      title='🛡️ Insurance Applications'
      subtitle='Track all customer service enquiries in one place'
      columns={columns}
      apiUrl='/api/Insurance'
      fileName='Insurance_Data'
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
