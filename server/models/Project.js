// const mongoose = require('mongoose');

// const projectSchema = new mongoose.Schema({
//   title: { type: String, required: true, trim: true },
//   slug: { type: String, unique: true },
//   description: { type: String, required: true },
//   shortDescription: { type: String },
//   location: { type: String, required: true },
//   city: { type: String, required: true, index: true },
//   state: { type: String, default: 'Maharashtra' },
//   pincode: { type: String },
//   latitude: { type: Number },
//   longitude: { type: Number },
//   reraNumber: { type: String },
//   price: { type: String, required: true },
//   priceMin: { type: Number },
//   priceMax: { type: Number },
//   bhkTypes: [{ type: String }],
//   area: { type: String },
//   areaMin: { type: Number },
//   areaMax: { type: Number },
//   status: {
//     type: String,
//     enum: ['Ready To Move', 'Under Construction', 'New Launch', 'Upcoming'],
//     default: 'Under Construction',
//     index: true,
//   },
//   possessionDate: { type: String },
//   totalUnits: { type: Number },
//   totalTowers: { type: Number },
//   totalFloors: { type: Number },
//   landArea: { type: String },
//   configuration: [{
//     bhk: String,
//     area: String,
//     price: String,
//   }],
//   amenities: [{ type: String }],
//   images: [{ type: String }],
//   heroImage: { type: String },
//   videoUrl: { type: String },
//   brochureUrl: { type: String },
//   nearbyLandmarks: [{
//     name: String,
//     distance: String,
//     type: String,
//   }],
//   highlights: [{ type: String }],
//   specifications: [{
//     category: String,
//     items: [{ label: String, value: String }],
//   }],
//   isFeatured: { type: Boolean, default: false, index: true },
//   isActive: { type: Boolean, default: true },
//   viewCount: { type: Number, default: 0 },
//   enquiryCount: { type: Number, default: 0 },
// }, { timestamps: true });

// projectSchema.pre('save', function(next) {
//   if (!this.slug) {
//     this.slug = this.title.toLowerCase()
//       .replace(/[^a-z0-9 -]/g, '')
//       .replace(/\s+/g, '-')
//       .replace(/-+/g, '-');
//   }
//   next();
// });

// module.exports = mongoose.model('Project', projectSchema);

const mongoose = require('mongoose');

// 1. Define the Sub-Schema first
const landmarkSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  distance: { type: String, required: true }, // e.g., '2 km'
  type: { 
    type: String, 
    enum: ['road', 'education', 'shopping', 'hospital', 'transport', 'other'], // Restricts to these types
    default: 'other'
  }
}, { _id: false }); // '_id: false' prevents Mongoose from creating an auto _id for every single landmark

const projectSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  slug: { type: String, unique: true },
  description: { type: String, required: true },
  shortDescription: { type: String },
  location: { type: String, required: true },
  city: { type: String, required: true, index: true },
  state: { type: String, default: 'Maharashtra' },
  pincode: { type: String },
  latitude: { type: Number },
  longitude: { type: Number },
  reraNumber: { type: String },
  price: { type: String, required: true },
  priceMin: { type: Number },
  priceMax: { type: Number },
  bhkTypes: [{ type: String }],
  area: { type: String },
  areaMin: { type: Number },
  areaMax: { type: Number },
  status: {
    type: String,
    enum: ['Ready To Move', 'Under Construction', 'New Launch', 'Upcoming'],
    default: 'Under Construction',
    index: true,
  },
  possessionDate: { type: String },
  totalUnits: { type: Number },
  totalTowers: { type: Number },
  totalFloors: { type: Number },
  landArea: { type: String },
  configuration: [{
    bhk: String,
    area: String,
    price: String,
  }],
  amenities: [{ type: String }],
  images: [{ type: String }],
  heroImage: { type: String },
  videoUrl: { type: String },
  brochureUrl: { type: String },
  
  // 2. Reference the Sub-Schema here
  nearbyLandmarks: [landmarkSchema], 
  
  highlights: [{ type: String }],
  specifications: [{
    category: String,
    items: [{ label: String, value: String }],
  }],
  isFeatured: { type: Boolean, default: false, index: true },
  isActive: { type: Boolean, default: true },
  viewCount: { type: Number, default: 0 },
  enquiryCount: { type: Number, default: 0 },
}, { timestamps: true });

// Slugify pre-save hook
projectSchema.pre('save', function(next) {
  if (!this.slug && this.title) {
    this.slug = this.title.toLowerCase()
      .replace(/[^a-z0-9 -]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-');
  }
  next();
});

module.exports = mongoose.model('Project', projectSchema);