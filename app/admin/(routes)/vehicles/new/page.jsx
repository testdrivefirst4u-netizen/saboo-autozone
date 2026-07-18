import VehicleEditor from '../../../../components/admincomponents/VehicleEditor';

export default function NewVehiclePage() {
  return (
    <div className='p-6'>
      <div className='mb-6'>
        <h1 className='text-3xl font-extrabold text-gray-900'>Add Vehicle</h1>
        <p className='text-gray-500 mt-1'>Create a new vehicle listing.</p>
      </div>
      <VehicleEditor />
    </div>
  );
}
