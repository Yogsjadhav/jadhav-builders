const mongoose = require('mongoose');

const commentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  comment: { type: String, required: true },
  isApproved: { type: Boolean, default: false },
}, { timestamps: true });

const blogSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  slug: { type: String, unique: true },
  excerpt: { type: String, required: true },
  content: { type: String, required: true },
  category: {
    type: String,
    enum: ['Buying Guide', 'Investment Tips', 'Property News', 'Interior Design', 'Market Trends', 'Legal Guide'],
    required: true,
  },
  tags: [{ type: String }],
  coverImage: { type: String },
  author: { type: String, default: 'Jadhav Builders Team' },
  authorAvatar: { type: String },
  readTime: { type: Number, default: 5 },
  viewCount: { type: Number, default: 0 },
  likes: { type: Number, default: 0 },
  comments: [commentSchema],
  isPublished: { type: Boolean, default: true },
  isFeatured: { type: Boolean, default: false },
  metaTitle: { type: String },
  metaDescription: { type: String },
}, { timestamps: true });

blogSchema.pre('save', function(next) {
  if (!this.slug) {
    this.slug = this.title.toLowerCase()
      .replace(/[^a-z0-9 -]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-');
  }
  next();
});

module.exports = mongoose.model('Blog', blogSchema);
