// ============================================
// Dr. Susheel Mimroth Dentistry — Booking Form Handler
// Dual: EmailJS email + WhatsApp redirect
// ============================================

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('bookingForm');

  // Initialize EmailJS with public key from config
  if (typeof emailjs !== 'undefined' && typeof CLINIC_CONFIG !== 'undefined') {
    emailjs.init(CLINIC_CONFIG.emailjs.publicKey);
  }

  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      if (form.classList.contains('form-processing')) return; // Prevent duplicate submits

      // ── Validate fields ──
      const nameEl = form.querySelector('#name');
      const phoneEl = form.querySelector('#phone');
      const emailEl = form.querySelector('#email');
      const serviceEl = form.querySelector('#service');
      const dateEl = form.querySelector('#date');
      const timeEl = form.querySelector('#time');
      const notesEl = form.querySelector('#notes');

      const name = nameEl ? nameEl.value.trim() : '';
      const phone = phoneEl ? phoneEl.value.trim() : '';
      const email = emailEl ? emailEl.value.trim() : '';
      const service = serviceEl ? serviceEl.value : '';
      const date = dateEl ? dateEl.value : '';
      const time = timeEl ? timeEl.value : '';
      const notes = notesEl ? notesEl.value.trim() : '';

      // Basic validation
      if (!name || !phone || !service || !date || !time) {
        showFormMessage('error', 'Please fill in all required fields.');
        return;
      }

      // Phone validation (Indian mobile: 10 digits, optional +91 prefix)
      let phoneClean = phone.replace(/[\s\-\(\)]/g, '');
      if (phoneClean.startsWith('+91')) phoneClean = phoneClean.substring(3);
      if (phoneClean.startsWith('0')) phoneClean = phoneClean.substring(1);
      
      if (!/^[6-9]\d{9}$/.test(phoneClean)) {
        showFormMessage('error', 'Please enter a valid 10-digit Indian mobile number.');
        return;
      }

      // Date validation (cannot be in the past) - Safe local date parsing
      const [year, month, day] = date.split('-');
      const selectedDate = new Date(year, month - 1, day);
      selectedDate.setHours(0,0,0,0);
      
      const today = new Date();
      today.setHours(0,0,0,0);
      if (selectedDate < today) {
        showFormMessage('error', 'Please select a future date for your appointment.');
        return;
      }

      // Email validation (only if provided)
      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showFormMessage('error', 'Please enter a valid email address.');
        return;
      }

      const submitBtn = form.querySelector('button[type="submit"]');

      // Show loading state
      if (submitBtn) {
        submitBtn.innerHTML = '<span class="form-spinner"></span> Processing...';
        submitBtn.disabled = true;
      }
      form.classList.add('form-processing');

      // ── Build Form Data Object ──
      const formData = {
        name: name,
        phone: phoneClean, // cleaned 10 digits
        email: email,
        service: service,
        date: date,
        time: time,
        notes: notes || 'None',
        timestamp: new Date().toLocaleString('en-IN')
      };

      // Step 2 — Send email via EmailJS (Change 1 structure)
      if (typeof emailjs !== 'undefined' && typeof CLINIC_CONFIG !== 'undefined') {
        try {
          await emailjs.send(
            CLINIC_CONFIG.emailjs.serviceId,
            CLINIC_CONFIG.emailjs.templateId,
            {
              patient_name: formData.name,
              patient_phone: formData.phone,
              patient_email: formData.email,
              service: formData.service,
              date: formData.date,
              time: formData.time,
              notes: formData.notes,
              timestamp: formData.timestamp
            }
          );
        } catch (error) {
          console.error('EmailJS error:', error);
          showFormMessage('warning', 'Notice: Internal booking notification delayed, but your WhatsApp request was sent.');
        }
      }

      // Step 3 — Open clinic WhatsApp with booking details
      const clinicMsg = `*New Appointment Booking!* 🦷\n---\n*Name:* ${formData.name}\n*Phone:* ${formData.phone}\n*Service:* ${formData.service}\n*Date:* ${formData.date}\n*Time:* ${formData.time}\n*Notes:* ${formData.notes}`;
      window.open(`https://wa.me/919602111888?text=${encodeURIComponent(clinicMsg)}`, '_blank');

      // Step 4 — Open patient WhatsApp with confirmation message (Change 5)
      const patientMsg = `Hi ${formData.name}! 👋\n\n✅ Your appointment request at Dr. Susheel Mimroth Dentistry has been received.\n\n📋 Booking Details:\n• Service: ${formData.service}\n• Date: ${formData.date}\n• Time: ${formData.time}\n\n⏰ We will confirm within 2 hours (Mon–Sat, 10AM–8PM).\n\nQuestions? Call us: +91 8209677176 😊`;
      window.open(`https://wa.me/91${formData.phone}?text=${encodeURIComponent(patientMsg)}`, '_blank');

      // Step 5 — Redirect to dynamic thankyou page (Change 3)
      const params = new URLSearchParams({
        name: formData.name,
        phone: formData.phone,
        service: formData.service,
        date: formData.date,
        time: formData.time
      });
      window.location.href = `thankyou.html?${params.toString()}`;
    });
  }
});

// ── Show inline form messages ──
function showFormMessage(type, message) {
  // Remove any existing messages
  const existingMsg = document.querySelector('.form-feedback-msg');
  if (existingMsg) existingMsg.remove();

  const successMsg = document.getElementById('successMessage');

  if (type === 'success' && successMsg) {
    // Use existing success UI
    successMsg.querySelector('h3').textContent = 'Request Sent!';
    successMsg.querySelector('p').innerHTML = message + 
      ` <br><small style="color:var(--text-muted);">We're also opening WhatsApp for your appointment request.</small>`;
    successMsg.style.display = 'block';
    return;
  }

  // Create inline feedback message
  const div = document.createElement('div');
  div.className = 'form-feedback-msg';
  div.style.cssText = `
    padding: 16px 20px; border-radius: 12px; margin-bottom: 20px;
    font-size: 15px; font-weight: 500; display: flex; align-items: center; gap: 10px;
    animation: fadeUpIn 0.4s ease forwards;
  `;

  if (type === 'error') {
    div.style.background = 'rgba(229, 62, 62, 0.08)';
    div.style.border = '1px solid rgba(229, 62, 62, 0.2)';
    div.style.color = '#C53030';
    div.innerHTML = `<i class="fas fa-exclamation-circle"></i> ${message}`;
  } else if (type === 'warning') {
    div.style.background = 'rgba(237, 137, 54, 0.08)';
    div.style.border = '1px solid rgba(237, 137, 54, 0.2)';
    div.style.color = '#C05621';
    div.innerHTML = `<i class="fas fa-exclamation-triangle"></i> ${message}`;
  }

  const form = document.getElementById('bookingForm');
  if (form) form.insertBefore(div, form.firstChild);

  // Auto-remove after 6 seconds
  setTimeout(() => div.remove(), 6000);
}
