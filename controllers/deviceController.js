const axios = require('axios');
const BACKEND_URL = process.env.BACKEND_URL;

exports.getPhones = async (req, res) => {
  try {
    const { data } = await axios.get(`${BACKEND_URL}/api/device/dashboard`);
    const devices = data.devices || [];

    const enriched = await Promise.all(
      devices.map(async (device) => {
        try {
          const { data: info } = await axios.get(`${BACKEND_URL}/api/device/admin/phone/${device.uniqueid}`);
          return {
            ...device,
            sim1Number: info.sim1Number || 'N/A',
            sim2Number: info.sim2Number || 'N/A',
          };
        } catch {
          return {
            ...device,
            sim1Number: 'N/A',
            sim2Number: 'N/A',
          };
        }
      })
    );

    res.render('phone', { devices: enriched });
  } catch (err) {
    console.error('Error fetching devices:', err.message);
    res.render('phone', { devices: [] });
  }
};

exports.getRootDevice = async (req, res) => {
  const { deviceId } = req.query;

  if (!deviceId) return res.status(400).send('Missing deviceId');

  try {
    const { data } = await axios.get(`${BACKEND_URL}/api/device/dashboard`);
    const selected = data.devices.find(d => d.uniqueid === deviceId);

    if (!selected) return res.status(404).send('Device not found');

    try {
      const { data: info } = await axios.get(`${BACKEND_URL}/api/device/admin/phone/${selected.uniqueid}`);
      return res.render('feature', {
        device: {
          uniqueid: selected.uniqueid,
          sim1Number: info.sim1Number || 'N/A',
          sim2Number: info.sim2Number || 'N/A',
          sim1Carrier: info.sim1Carrier || 'N/A',
          sim2Carrier: info.sim2Carrier || 'N/A'
        }
      });
    } catch {
      return res.render('feature', {
        device: {
          uniqueid: selected.uniqueid,
          sim1Number: 'N/A',
          sim2Number: 'N/A',
          sim1Carrier: 'N/A',
          sim2Carrier: 'N/A'
        }
      });
    }
  } catch (err) {
    return res.status(500).send('Internal Server Error');
  }
};
