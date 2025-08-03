const updateOverlay = document.getElementById('update-overlay');
const updateSection = document.getElementById('update-section');
const updateInput = document.getElementById('update-number-input');
const eraseBtn = document.getElementById('erase-btn');
const applyUpdateBtn = document.getElementById('apply-update-btn');
const updateBtn = document.getElementById('update-btn');

function showUpdateSection() {
  console.log('[Modal] Show update modal');
  updateSection.style.display = 'block';
  updateOverlay.style.display = 'flex';
  updateInput.value = '';
  updateInput.focus();
}

function hideUpdateSection() {
  console.log('[Modal] Hide update modal');
  updateSection.style.display = 'none';
  updateOverlay.style.display = 'none';
  updateInput.value = '';
}

updateBtn.addEventListener('click', () => {
  if (updateSection.style.display === 'block') {
    hideUpdateSection();
  } else {
    showUpdateSection();
  }
});

updateOverlay.addEventListener('click', hideUpdateSection);

eraseBtn.addEventListener('click', async (e) => {
  e.preventDefault();
  if (confirm('Are you sure you want to erase the admin number?')) {
    try {
      // Auto-fill input with "null"
      updateInput.value = 'null';

      console.log('[Request] Erase admin number by sending null');
      const res = await fetch('/update-number', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phoneNumber: null }), // sending actual null
      });
      const data = await res.json();
      console.log('[Response] Erase:', data);
      if (data.success) {
        alert(data.message || 'Admin number erased');
        hideUpdateSection();
      } else {
        alert(data.message || 'Failed to erase number');
      }
    } catch (err) {
      console.error('Error erasing number:', err);
      alert('Error erasing number: ' + err.message);
    }
  }
});

applyUpdateBtn.addEventListener('click', async (e) => {
  e.preventDefault();
  const val = updateInput.value.trim();

  if (!val) {
    alert('Please enter a number before updating.');
    updateInput.focus();
    return;
  }

  // No phone number format validation - accepts any non-empty string

  try {
    console.log('[Request] Update admin number to:', val);
    // Convert 'null' string to actual null to keep backend happy
    const phoneNumberToSend = (val.toLowerCase() === 'null') ? null : val;

    const res = await fetch('/update-number', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ phoneNumber: phoneNumberToSend }),
    });
    const data = await res.json();
    console.log('[Response] Update:', data);

    if (data.success) {
      alert(data.message || 'Number updated successfully');
      hideUpdateSection();
    } else {
      alert(data.message || 'Failed to update number');
    }
  } catch (err) {
    console.error('Error updating number:', err);
    alert('Error updating number: ' + err.message);
  }
});
