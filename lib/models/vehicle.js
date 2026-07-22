import mongoose from 'mongoose';

const SpecRowSchema = new mongoose.Schema(
  {
    label: String,
    value: String,
  },
  { _id: false }
);

const SpecGroupSchema = new mongoose.Schema(
  {
    title: String,
    rows: [SpecRowSchema],
  },
  { _id: false }
);

const SpecStripItemSchema = new mongoose.Schema(
  {
    label: String,
    value: String,
    unit: String,
    text: String,
    icon: String,
  },
  { _id: false }
);

const ColorSchema = new mongoose.Schema(
  {
    name: String,
    hex: String,
  },
  { _id: false }
);

// A named configuration of the same vehicle with its own price — e.g.
// Partner 4 Tyre's CBC/FSD/HSD body variants, or MiTR's CBC/Fully Built
// options. Only used where a model genuinely has more than one variant.
const VariantSchema = new mongoose.Schema(
  {
    name: String,
    price: String,
  },
  { _id: false }
);

const VehicleSchema = new mongoose.Schema(
  {
    slug: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    title: { type: String, required: true },
    category: {
      type: String,
      enum: ['LCV', 'Electric'],
      default: 'LCV',
    },
    // Sub-classification used to group the /vehicles catalog page into
    // sections. Only meaningful when category is 'LCV'.
    type: {
      type: String,
      enum: ['SCV Goods Carrier', 'LCV Goods Carrier', 'LCV Passenger'],
      default: 'SCV Goods Carrier',
    },
    price: String,
    variants: [VariantSchema],
    desc: String,
    banner: String,
    image: String,
    alt: String,
    breadcrumb: String,
    brochure: String,

    colors: [ColorSchema],
    colorImages: {
      type: Map,
      of: String,
      default: undefined,
    },

    exteriorImages: [String],
    interiorImages: [String],
    frames360: [String],

    values: {
      power: String,
      gvw: String,
      wheelbase: String,
      engine: String,
      fuel: String,
      payload: String,
    },

    specs: [SpecStripItemSchema],
    specsData: [SpecGroupSchema],

    seo: {
      title: String,
      description: String,
      keywords: String,
    },

    isPublished: { type: Boolean, default: false },
  },
  { timestamps: true }
);

// Explicit collection name: the pre-existing getOnRoadPrice lead model
// registers as mongoose.model('vehicle', ...), which defaults to the same
// "vehicles" collection this model would otherwise also default to.
const Vehicle =
  mongoose.models.Vehicle || mongoose.model('Vehicle', VehicleSchema, 'vehicleCatalog');
export default Vehicle;
