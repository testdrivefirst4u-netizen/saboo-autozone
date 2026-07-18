import mongoose from 'mongoose';

const BannerSchema = new mongoose.Schema(
  {
    // Internal-only label shown in the admin list — never rendered on the site.
    title: String,

    desktopImage: { type: String, required: true },
    // Optional portrait crop for small screens. Falls back to desktopImage
    // on the frontend when not set.
    mobileImage: String,

    // Optional destination when the banner is clicked — can be an internal
    // path ("/vehicles") or a full URL.
    link: String,

    // Lower numbers appear first in the carousel.
    order: { type: Number, default: 0 },

    isPublished: { type: Boolean, default: false },
  },
  { timestamps: true }
);

const Banner = mongoose.models.Banner || mongoose.model('Banner', BannerSchema, 'banners');
export default Banner;
