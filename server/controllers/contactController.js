const Lead = require('../models/Lead');
const nodemailer = require('nodemailer');

exports.submitContact = async (req, res) => {
  try {
    const { name, email, phone, subject, message } = req.body;
    const lead = await Lead.create({ name, email, phone, subject, message, source: 'contact_form' });

    // Send email notification
    try {
      const transporter = nodemailer.createTransport({
        host: process.env.EMAIL_HOST,
        port: process.env.EMAIL_PORT,
        auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS },
      });
      await transporter.sendMail({
        from: process.env.EMAIL_FROM || 'noreply@jadhavbuilders.com',
        to: process.env.EMAIL_USER,
        subject: `New Contact: ${subject}`,
        html: `<h3>New Contact Form Submission</h3>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Phone:</strong> ${phone}</p>
          <p><strong>Subject:</strong> ${subject}</p>
          <p><strong>Message:</strong> ${message}</p>`,
      });
    } catch (emailErr) {
      console.log('Email notification failed:', emailErr.message);
    }

    res.status(201).json({ success: true, message: 'Your message has been sent. We will contact you shortly!', lead });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

exports.submitSiteVisit = async (req, res) => {
  try {
    const lead = await Lead.create({ ...req.body, source: 'site_visit' });
    res.status(201).json({ success: true, message: 'Site visit booked successfully! Our team will confirm your appointment.', lead });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

exports.submitCallback = async (req, res) => {
  try {
    const lead = await Lead.create({ ...req.body, source: 'callback_request' });
    res.status(201).json({ success: true, message: 'Callback request submitted! We will call you shortly.', lead });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};
