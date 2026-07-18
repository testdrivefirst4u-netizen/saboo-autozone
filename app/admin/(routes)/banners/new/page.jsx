import BannerEditor from '../../../../components/admincomponents/BannerEditor';

export default function NewBannerPage() {
  return (
    <div className='p-6'>
      <div className='mb-6'>
        <h1 className='text-3xl font-extrabold text-gray-900'>Add Banner</h1>
        <p className='text-gray-500 mt-1'>Create a new homepage carousel banner.</p>
      </div>
      <BannerEditor />
    </div>
  );
}
