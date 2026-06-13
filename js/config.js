// ============================================
// Shubham Dental Clinic — Centralized Config
// Change clinic details HERE ONLY — all pages auto-update
// ============================================

const CLINIC_CONFIG = {
  // ── Clinic Identity ──
  clinicName: "Shubham Dental Clinic",
  tagline: "Blending Art, Skill & Precision",
  foundedYear: 2011,

  // ── Contact Details ──
  phone: "+91 8209677176",
  phoneRaw: "+918209677176",          // for tel: links
  whatsappNumber: "919602111888",     // for wa.me links
  email: "mrdulpir@gmail.com",
  address: "Maharana Pratap Circle, 171/06, Haldighati Marg, Opp. Mewar Apartment, Sector 17, Pratap Nagar, Jaipur, Rajasthan 302033",
  city: "Jaipur",
  state: "Rajasthan",
  pincode: "302033",

  // ── Working Hours ──
  workingHours: "Mon–Sat: 10AM–1:30PM & 4PM–8PM | Sun: 10:30AM–1PM",
  workingHoursDetailed: {
    weekdays: "Monday – Saturday: 10:00 AM – 1:30 PM & 4:00 PM – 8:00 PM",
    sunday: "Sunday: 10:30 AM – 1:00 PM (Emergency only)"
  },

  // ── Social Links ──
  social: {
    facebook: "#",
    instagram: "#",
    twitter: "#"
  },

  // ── External Integrations ──
  googleMapsEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3559.8!2d75.8287957!3d26.8109161!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396db4a8738f0bf9%3A0xb03be2f6d4619efc!2sShubham%20Health%20Care%20%2F%20SHUBHAM%20DENTAL%20CLINIC!5e0!3m2!1sen!2sin!4v1718100000000!5m2!1sen!2sin",
  googleMapsLink: "https://maps.app.goo.gl/1e7ExBS56sXLrt5F7",

  // ── EmailJS (Replace with real credentials) ──
  emailjs: {
    serviceId: "YOUR_SERVICE_ID",
    templateId: "YOUR_TEMPLATE_ID",
    staffTemplateId: "TEMPLATE_STAFF_NOTIFICATION",
    publicKey: "YOUR_PUBLIC_KEY"
  },

  // ── Google Analytics 4 (Replace with real Measurement ID) ──
  ga4MeasurementId: "G-XXXXXXXXXX",

  // ── WhatsApp Pre-filled Messages ──
  whatsapp: {
    general: "Hello, I want to request a dental appointment. Please confirm availability.",
    homepage: "Hi, I'd like to request a dental appointment.",
    services: "Hi, I have a query about your dental services.",
    contact: "Hi, I need help with something.",
    emergency: "URGENT: I need emergency dental care immediately. Please respond ASAP.",
    pricing: "Hello, I would like to know the cost of dental treatment."
  }
};

// ── Helper: Build WhatsApp URL ──
function waLink(messageKey) {
  const msg = CLINIC_CONFIG.whatsapp[messageKey] || CLINIC_CONFIG.whatsapp.general;
  return `https://wa.me/${CLINIC_CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}`;
}

// ── Helper: Build WhatsApp URL with custom message ──
function waCustomLink(message) {
  return `https://wa.me/${CLINIC_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

// ── Helper: Build tel: link ──
function telLink() {
  return `tel:${CLINIC_CONFIG.phoneRaw}`;
}
