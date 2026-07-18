import { notFound } from 'next/navigation';
import { ConnectDB } from '../../../../../lib/config/db';
import Blog from '../../../../../lib/models/blog';
import BlogEditor from '../../../../components/admincomponents/BlogEditor';

export default async function EditBlogPage({ params }) {
  const { id } = await params;

  await ConnectDB();
  const blog = await Blog.findById(id).lean();

  if (!blog) {
    notFound();
  }

  return (
    <div className='p-6'>
      <div className='mb-6'>
        <h1 className='text-3xl font-extrabold text-gray-900'>Edit Blog Post</h1>
        <p className='text-gray-500 mt-1'>{blog.title}</p>
      </div>
      <BlogEditor blog={JSON.parse(JSON.stringify(blog))} />
    </div>
  );
}
