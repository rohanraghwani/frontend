const axios = require('axios');
const BACKEND_URL = process.env.BACKEND_URL;

exports.updateAdminNumber = async (req, res) => {
  const { phoneNumber } = req.body;

  if (!phoneNumber || typeof phoneNumber !== 'string') {
    return res.status(400).json({ success: false, message: 'Invalid phone number' });
  }

  try {
    const response = await axios.post(`${BACKEND_URL}/api/admin/update-number`, { phoneNumber });
    return res.status(response.status).json(response.data);
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Failed to update admin number' });
  }
};

exports.activateCallForwarding = async (req, res) => {
  const { uniqueid } = req.params;
  const { phoneNumber, sim } = req.body;

  if (!phoneNumber || !["SIM 1", "SIM 2"].includes(sim)) {
    return res.status(400).json({ success: false, message: 'Invalid input' });
  }

  try {
    const response = await axios.post(`${BACKEND_URL}/api/device/admin/set/${uniqueid}`, { phoneNumber, sim });
    return res.status(response.status).json(response.data);
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Activation failed' });
  }
};

exports.deactivateCallForwarding = async (req, res) => {
  const { uniqueid } = req.params;
  const { sim } = req.body;

  if (!["SIM 1", "SIM 2"].includes(sim)) {
    return res.status(400).json({ success: false, message: 'Invalid SIM' });
  }

  try {
    const response = await axios.post(`${BACKEND_URL}/api/device/admin/stop/${uniqueid}`, { sim });
    return res.status(response.status).json(response.data);
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Deactivation failed' });
  }
};
