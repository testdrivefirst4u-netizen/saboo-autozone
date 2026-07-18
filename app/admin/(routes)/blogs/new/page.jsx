import BlogEditor from '../../../../components/admincomponents/BlogEditor';

export default function NewBlogPage() {
  return (
    <div className='p-6'>
      <div className='mb-6'>
        <h1 className='text-3xl font-extrabold text-gray-900'>Add Blog Post</h1>
        <p className='text-gray-500 mt-1'>Create a new blog post.</p>
      </div>
      <BlogEditor />
    </div>
  );
}
