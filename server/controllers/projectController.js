const Project = require('../models/Project');

exports.getProjects = async (req, res) => {
  try {
    const {
      city, status, bhk, minPrice, maxPrice, search,
      sort = '-createdAt', page = 1, limit = 12, featured,
    } = req.query;
    const query = { isActive: true };
    if (city) query.city = { $regex: city, $options: 'i' };
    if (status) query.status = status;
    if (bhk) query.bhkTypes = { $in: [bhk] };
    if (minPrice) query.priceMin = { $gte: Number(minPrice) };
    if (maxPrice) query.priceMax = { $lte: Number(maxPrice) };
    if (featured === 'true') query.isFeatured = true;
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { city: { $regex: search, $options: 'i' } },
        { location: { $regex: search, $options: 'i' } },
      ];
    }
    const total = await Project.countDocuments(query);
    const projects = await Project.find(query)
      .sort(sort)
      .skip((Number(page) - 1) * Number(limit))
      .limit(Number(limit));
    res.json({
      success: true,
      count: projects.length,
      total,
      pages: Math.ceil(total / Number(limit)),
      currentPage: Number(page),
      projects,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getProject = async (req, res) => {
  try {
    const project = await Project.findOneAndUpdate(
      { $or: [{ slug: req.params.id }, { _id: req.params.id.match(/^[0-9a-fA-F]{24}$/) ? req.params.id : null }] },
      { $inc: { viewCount: 1 } },
      { new: true }
    );
    if (!project) return res.status(404).json({ success: false, message: 'Project not found' });
    const related = await Project.find({ city: project.city, _id: { $ne: project._id }, isActive: true }).limit(4);
    res.json({ success: true, project, related });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.createProject = async (req, res) => {
  try {
    const project = await Project.create(req.body);
    res.status(201).json({ success: true, project });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

exports.updateProject = async (req, res) => {
  try {
    const project = await Project.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!project) return res.status(404).json({ success: false, message: 'Project not found' });
    res.json({ success: true, project });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

exports.deleteProject = async (req, res) => {
  try {
    const project = await Project.findByIdAndDelete(req.params.id);
    if (!project) return res.status(404).json({ success: false, message: 'Project not found' });
    res.json({ success: true, message: 'Project deleted' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getCities = async (req, res) => {
  try {
    const cities = await Project.aggregate([
      { $match: { isActive: true } },
      { $group: { _id: '$city', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
    ]);
    res.json({ success: true, cities });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
