const Team = require('../models/Team');

exports.getTeam = async (req, res) => {
  try {
    const team = await Team.find({ isActive: true }).sort('order');
    res.json({ success: true, count: team.length, team });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.createMember = async (req, res) => {
  try {
    const member = await Team.create(req.body);
    res.status(201).json({ success: true, member });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

exports.updateMember = async (req, res) => {
  try {
    const member = await Team.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ success: true, member });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

exports.deleteMember = async (req, res) => {
  try {
    await Team.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Team member deleted' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
