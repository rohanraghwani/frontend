// Open SMS modal and update data
function openSmsModal(btn) {
  document.getElementById('sms-sim-label-1').innerText = btn.dataset.sim1 || 'SIM 1';
  document.getElementById('sms-sim-label-2').innerText = btn.dataset.sim2 || 'SIM 2';
  document.getElementById('sms-uniqueid-value').innerText = btn.dataset.uniqueid || 'N/A';
  toggleSmsModal();
}

// Open Call modal and update data
function openCallModal(btn) {
  document.getElementById('call-sim-label-1').innerText = btn.dataset.sim1 || 'SIM 1';
  document.getElementById('call-sim-label-2').innerText = btn.dataset.sim2 || 'SIM 2';
  document.getElementById('call-uniqueid-value').innerText = btn.dataset.uniqueid || 'N/A';
  toggleCallModal();
}

// Toggle SMS modal visibility
function toggleSmsModal() {
  const m = document.getElementById('smsModal');
  m.style.display = m.style.display === 'flex' ? 'none' : 'flex';
  m.style.alignItems = 'center';
  m.style.justifyContent = 'center';
}

// Toggle Call modal visibility
function toggleCallModal() {
  const m = document.getElementById('callModal');
  m.style.display = m.style.display === 'flex' ? 'none' : 'flex';
  m.style.alignItems = 'center';
  m.style.justifyContent = 'center';
}
