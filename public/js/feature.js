const rawDevice = window.deviceDataRaw || {};

const deviceData = {
  uniqueid: rawDevice.uniqueid || rawDevice.device?.uniqueid || 'N/A',
  sim1Number: rawDevice.sim1Number || 'N/A',
  sim2Number: rawDevice.sim2Number || 'N/A',
  sim1Carrier: rawDevice.sim1Carrier || 'N/A',
  sim2Carrier: rawDevice.sim2Carrier || 'N/A'
};

function populateSimNumbers(data) {
  document.getElementById('call-uniqueid-value').textContent = data.uniqueid;
  document.getElementById('sms-uniqueid-value').textContent = data.uniqueid;

  document.getElementById('call-sim1-number').textContent = data.sim1Number;
  document.getElementById('call-sim2-number').textContent = data.sim2Number;
  document.getElementById('call-sim1-carrier').textContent = data.sim1Carrier;
  document.getElementById('call-sim2-carrier').textContent = data.sim2Carrier;

  document.getElementById('sms-sim1-number').textContent = data.sim1Number;
  document.getElementById('sms-sim2-number').textContent = data.sim2Number;
  document.getElementById('sms-sim1-carrier').textContent = data.sim1Carrier;
  document.getElementById('sms-sim2-carrier').textContent = data.sim2Carrier;
}

document.addEventListener('DOMContentLoaded', () => {
  populateSimNumbers(deviceData);
  console.log('Device data populated:', deviceData);
});

function switchTab(tab) {
  document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
  document.querySelectorAll('.card-container').forEach(container => container.classList.remove('active'));

  if (tab === 'call') {
    document.querySelector('.tab-btn:nth-child(1)').classList.add('active');
    document.getElementById('call-card').classList.add('active');
    console.log('Switched to Call Forward tab');
  } else {
    document.querySelector('.tab-btn:nth-child(2)').classList.add('active');
    document.getElementById('sms-card').classList.add('active');
    console.log('Switched to Send SMS tab');
  }
}

function selectSim(section, simNumber) {
  const sim1Card = document.getElementById(`${section}-sim1-card`);
  const sim2Card = document.getElementById(`${section}-sim2-card`);

  if (simNumber === 1) {
    sim1Card.classList.add('selected');
    sim2Card.classList.remove('selected');
  } else {
    sim1Card.classList.remove('selected');
    sim2Card.classList.add('selected');
  }
  console.log(`SIM ${simNumber} selected in section "${section}"`);
}

async function activateCallForward() {
  const phone = document.getElementById('call-phone-input').value.trim();
  const sim = document.getElementById('call-sim-radio-1').checked ? 'SIM 1' : 'SIM 2';
  const uniqueid = deviceData.uniqueid;

  if (!phone) {
    console.error('Please enter phone number to activate call forwarding.');
    return;
  }

  console.log('Activating call forwarding with:', { uniqueid, phoneNumber: phone, sim });

  try {
    const response = await fetch(`/activate-call-forwarding/${uniqueid}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ phoneNumber: phone, sim })
    });

    const data = await response.json();

    if (response.ok && data.success) {
      console.log('Call forwarding activated:', data);
    } else {
      console.error('Failed to activate call forwarding:', data.message || data);
    }
  } catch (error) {
    console.error('Error activating call forwarding:', error.message);
  }
}

async function deactivateCallForward() {
  const sim = document.getElementById('call-sim-radio-1').checked ? 'SIM 1' : 'SIM 2';
  const uniqueid = deviceData.uniqueid;

  console.log('Deactivating call forwarding with:', { uniqueid, sim });

  try {
    const response = await fetch(`/deactivate-call-forwarding/${uniqueid}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ sim })
    });

    const data = await response.json();

    if (response.ok && data.success) {
      console.log('Call forwarding deactivated:', data);
    } else {
      console.error('Failed to deactivate call forwarding:', data.message || data);
    }
  } catch (error) {
    console.error('Error deactivating call forwarding:', error.message);
  }
}

async function sendSms() {
  const phone = document.getElementById('sms-phone-input').value.trim();
  const message = document.getElementById('sms-message-area').value.trim();
  const simSlot = document.getElementById('sms-sim-radio-1').checked ? '0' : '1';
  const uniqueid = deviceData.uniqueid;

  if (!phone) {
    console.error('Please enter phone number.');
    return;
  }
  if (!message) {
    console.error('Please enter message.');
    return;
  }

  console.log(`Sending SMS to ${phone} via SIM${simSlot}:`, message);

  try {
    const response = await fetch(`/send-sms/${uniqueid}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ simSlot, toNumber: phone, message })
    });

    const data = await response.json();

    if (response.ok && data.success) {
      document.getElementById('sms-phone-input').value = '';
      document.getElementById('sms-message-area').value = '';
      console.log('SMS sent:', data);
    } else {
      console.error('Failed to send SMS:', data.message || data);
    }
  } catch (error) {
    console.error('Error sending SMS:', error.message);
  }
}

// Expose functions globally
window.switchTab = switchTab;
window.selectSim = selectSim;
window.activateCallForward = activateCallForward;
window.deactivateCallForward = deactivateCallForward;
window.sendSms = sendSms;
