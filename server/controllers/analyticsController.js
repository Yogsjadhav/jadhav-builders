const Project = require('../models/Project');
const Lead = require('../models/Lead');
const Blog = require('../models/Blog');
const Testimonial = require('../models/Testimonial');

exports.getDashboardStats = async (req, res) => {
  try {
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const monthStart = new Date(today.getFullYear(), today.getMonth(), 1);

    const [
      totalProjects, totalLeads, todayLeads, monthlyLeads,
      totalBlogs, totalTestimonials,
      leadsByCity, leadsByMonth, projectsByStatus, projectsByCity,
    ] = await Promise.all([
      Project.countDocuments({ isActive: true }),
      Lead.countDocuments(),
      Lead.countDocuments({ createdAt: { $gte: today } }),
      Lead.countDocuments({ createdAt: { $gte: monthStart } }),
      Blog.countDocuments({ isPublished: true }),
      Testimonial.countDocuments({ isActive: true }),
      Lead.aggregate([
        { $match: { city: { $ne: null, $ne: '' } } },
        { $group: { _id: '$city', count: { $sum: 1 } } },
        { $sort: { count: -1 } }, { $limit: 8 },
      ]),
      Lead.aggregate([
        {
          $group: {
            _id: { year: { $year: '$createdAt' }, month: { $month: '$createdAt' } },
            count: { $sum: 1 },
          },
        },
        { $sort: { '_id.year': 1, '_id.month': 1 } }, { $limit: 12 },
      ]),
      Project.aggregate([
        { $group: { _id: '$status', count: { $sum: 1 } } },
      ]),
      Project.aggregate([
        { $group: { _id: '$city', count: { $sum: 1 } } },
        { $sort: { count: -1 } }, { $limit: 10 },
      ]),
    ]);

    res.json({
      success: true,
      stats: {
        totalProjects, totalLeads, todayLeads, monthlyLeads,
        totalBlogs, totalTestimonials,
        leadsByCity, leadsByMonth, projectsByStatus, projectsByCity,
      },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
