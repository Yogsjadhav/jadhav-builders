const Lead = require('../models/Lead');
const { Parser } = require('json2csv');

exports.createLead = async (req, res) => {
  try {
    const lead = await Lead.create(req.body);
    res.status(201).json({ success: true, message: 'Your enquiry has been submitted successfully!', lead });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

exports.getLeads = async (req, res) => {
  try {
    const { source, status, city, search, page = 1, limit = 20, sort = '-createdAt' } = req.query;
    const query = {};
    if (source) query.source = source;
    if (status) query.status = status;
    if (city) query.city = { $regex: city, $options: 'i' };
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
        { phone: { $regex: search, $options: 'i' } },
      ];
    }
    const total = await Lead.countDocuments(query);
    const leads = await Lead.find(query)
      .populate('projectId', 'title city')
      .sort(sort)
      .skip((Number(page) - 1) * Number(limit))
      .limit(Number(limit));
    res.json({ success: true, count: leads.length, total, pages: Math.ceil(total / Number(limit)), leads });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getLead = async (req, res) => {
  try {
    const lead = await Lead.findById(req.params.id).populate('projectId', 'title city heroImage');
    if (!lead) return res.status(404).json({ success: false, message: 'Lead not found' });
    if (!lead.isRead) { lead.isRead = true; await lead.save(); }
    res.json({ success: true, lead });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.updateLead = async (req, res) => {
  try {
    const lead = await Lead.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!lead) return res.status(404).json({ success: false, message: 'Lead not found' });
    res.json({ success: true, lead });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

exports.deleteLead = async (req, res) => {
  try {
    await Lead.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Lead deleted' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.exportLeads = async (req, res) => {
  try {
    const leads = await Lead.find().lean();
    const fields = ['name', 'email', 'phone', 'subject', 'message', 'projectName', 'city', 'source', 'status', 'createdAt'];
    const parser = new Parser({ fields });
    const csv = parser.parse(leads);
    res.header('Content-Type', 'text/csv');
    res.attachment('leads.csv');
    res.send(csv);
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getLeadStats = async (req, res) => {
  try {
    const total = await Lead.countDocuments();
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const todayCount = await Lead.countDocuments({ createdAt: { $gte: today } });
    const monthly = await Lead.aggregate([
      { $group: { _id: { month: { $month: '$createdAt' }, year: { $year: '$createdAt' } }, count: { $sum: 1 } } },
      { $sort: { '_id.year': -1, '_id.month': -1 } },
      { $limit: 12 },
    ]);
    const byCity = await Lead.aggregate([
      { $group: { _id: '$city', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 10 },
    ]);
    const bySource = await Lead.aggregate([
      { $group: { _id: '$source', count: { $sum: 1 } } },
    ]);
    res.json({ success: true, stats: { total, today: todayCount, monthly, byCity, bySource } });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
