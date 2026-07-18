import mongoose from 'mongoose';

const BlogSchema = new mongoose.Schema(
  {
    slug: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    title: { type: String, required: true },
    excerpt: String,
    content: String,
    coverImage: String,
    author: { type: String, default: 'Saboo AutoZone' },
    category: { type: String, default: 'General' },
    tags: [String],

    seo: {
      title: String,
      description: String,
      keywords: String,
    },

    isPublished: { type: Boolean, default: false },
  },
  { timestamps: true }
);

const Blog = mongoose.models.Blog || mongoose.model('Blog', BlogSchema, 'blogs');
export default Blog;
