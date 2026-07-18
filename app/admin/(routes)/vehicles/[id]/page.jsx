import { notFound } from 'next/navigation';
import { ConnectDB } from '../../../../../lib/config/db';
import Vehicle from '../../../../../lib/models/vehicle';
import VehicleEditor from '../../../../components/admincomponents/VehicleEditor';

export default async function EditVehiclePage({ params }) {
  const { id } = await params;

  await ConnectDB();
  const vehicle = await Vehicle.findById(id).lean();

  if (!vehicle) {
    notFound();
  }

  return (
    <div className='p-6'>
      <div className='mb-6'>
        <h1 className='text-3xl font-extrabold text-gray-900'>Edit Vehicle</h1>
        <p className='text-gray-500 mt-1'>{vehicle.title}</p>
      </div>
      <VehicleEditor vehicle={JSON.parse(JSON.stringify(vehicle))} />
    </div>
  );
}
