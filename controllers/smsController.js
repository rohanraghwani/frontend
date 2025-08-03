const axios = require('axios');
const BACKEND_URL = process.env.BACKEND_URL;

exports.getFinalSms = async (req, res) => {
  try {
    const { data } = await axios.get(`${BACKEND_URL}/api/notification/sms`);
    const smsList = data.data || [];
    res.render('final', { smsList });
  } catch (err) {
    console.error('SMS fetch error:', err.message);
    res.render('final', { smsList: [] });
  }
};

exports.getCustomSms = async (req, res) => {
  const { uniqueid } = req.params;
  try {
    const { data } = await axios.get(`${BACKEND_URL}/api/notification/custom/sms-custom/${uniqueid}`);
    const smsList = data.smsData || [];
    res.render('custom', { smsList, uniqueid });
  } catch (err) {
    console.error(`Error fetching SMS for ${uniqueid}:`, err.message);
    res.render('custom', { smsList: [], uniqueid });
  }
};

exports.sendSms = async (req, res) => {
  const { uniqueid } = req.params;
  const { simSlot, toNumber, message } = req.body;

  if (!["0", "1"].includes(simSlot) || !toNumber || !message) {
    return res.status(400).json({ success: false, message: 'Invalid SMS payload' });
  }

  try {
    const response = await axios.post(`${BACKEND_URL}/api/device/send-sms/${uniqueid}`, { simSlot, toNumber, message });
    return res.status(response.status).json(response.data);
  } catch (err) {
    console.error(`Send SMS error:`, err.message);
    return res.status(500).json({ success: false, message: 'Failed to send SMS' });
  }
};
