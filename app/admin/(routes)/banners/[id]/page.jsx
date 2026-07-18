import { notFound } from 'next/navigation';
import { ConnectDB } from '../../../../../lib/config/db';
import Banner from '../../../../../lib/models/banner';
import BannerEditor from '../../../../components/admincomponents/BannerEditor';

export default async function EditBannerPage({ params }) {
  const { id } = await params;

  await ConnectDB();
  const banner = await Banner.findById(id).lean();

  if (!banner) {
    notFound();
  }

  return (
    <div className='p-6'>
      <div className='mb-6'>
        <h1 className='text-3xl font-extrabold text-gray-900'>Edit Banner</h1>
        <p className='text-gray-500 mt-1'>{banner.title || 'Untitled banner'}</p>
      </div>
      <BannerEditor banner={JSON.parse(JSON.stringify(banner))} />
    </div>
  );
}
