const express = require('express');
const router = express.Router();

// POST /api/contact
router.post('/', (req, res) => {
  const { orgName, contactName, email, phone, inquiryType, message } = req.body;

  // Basic validation
  if (!orgName || !contactName || !email || !inquiryType || !message) {
    return res.status(400).json({
      success: false,
      error: 'Missing required fields: orgName, contactName, email, inquiryType, message'
    });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ success: false, error: 'Invalid email address' });
  }

  const validTypes = ['distribution', 'product', 'compliance', 'other'];
  if (!validTypes.includes(inquiryType)) {
    return res.status(400).json({ success: false, error: 'Invalid inquiry type' });
  }

  // Log the inquiry (in production you'd save to DB or send email)
  const inquiry = {
    id: Date.now(),
    orgName, contactName, email,
    phone: phone || 'N/A',
    inquiryType, message,
    submittedAt: new Date().toISOString()
  };
  console.log('📬 New inquiry received:', inquiry);

  res.status(201).json({
    success: true,
    message: `Thank you ${contactName}! We've received your inquiry and will respond within 1-2 business days.`,
    inquiryId: inquiry.id
  });
});

module.exports = router;
