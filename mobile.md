# Change Request — Mobile App Style UI (Like Clove Dental)
**Project:** Dr. Susheel Mimroth Dentistry
**Reference:** clovedental.in mobile website
**Priority:** CRITICAL
**Goal:** Website should feel and look like a proper mobile app

---

## The 6 Big Changes

---

## Change 1 — Sticky Bottom Navigation Bar (Most Important)

### What it looks like
Fixed bar always visible at bottom of screen — exactly like Clove Dental.
4 icons: Book Appointment | WhatsApp | Services | Call Us

### HTML — add before closing </body> tag on index.html:
```html
<div class="mobile-bottom-bar">

  <a href="contact.html" class="bottom-bar-item">
    <div class="bottom-bar-icon">📅</div>
    <div class="bottom-bar-label">Book Now</div>
  </a>

  <a href="services.html" class="bottom-bar-item">
    <div class="bottom-bar-icon">🦷</div>
    <div class="bottom-bar-label">Services</div>
  </a>

  <a href="https://wa.me/919602111888?text=Hi%20I%20want%20to%20book%20an%20appointment"
     target="_blank" class="bottom-bar-item bottom-bar-center">
    <div class="bottom-bar-icon whatsapp-icon">💬</div>
    <div class="bottom-bar-label">WhatsApp</div>
  </a>

  <a href="doctors.html" class="bottom-bar-item">
    <div class="bottom-bar-icon">👨‍⚕️</div>
    <div class="bottom-bar-label">Doctors</div>
  </a>

  <a href="tel:+918209677176" class="bottom-bar-item">
    <div class="bottom-bar-icon">📞</div>
    <div class="bottom-bar-label">Call Us</div>
  </a>

</div>
```

### CSS:
```css
.mobile-bottom-bar {
  display: none;
}

@media (max-width: 768px) {
  /* Show bottom bar on mobile */
  .mobile-bottom-bar {
    display: flex;
    position: fixed;
    bottom: 0;
    left: 0;
    width: 100%;
    background: white;
    border-top: 1px solid #e8e8e8;
    box-shadow: 0 -4px 20px rgba(0,0,0,0.1);
    z-index: 9999;
    padding: 8px 0 12px 0;
    justify-content: space-around;
    align-items: center;
  }

  .bottom-bar-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
    text-decoration: none;
    color: #1A3C5E;
    flex: 1;
  }

  .bottom-bar-icon {
    font-size: 1.4rem;
  }

  .bottom-bar-label {
    font-size: 0.65rem;
    font-weight: 600;
    color: #6B7A8D;
    text-align: center;
  }

  /* WhatsApp center button — bigger and highlighted */
  .bottom-bar-center .bottom-bar-icon {
    background: #25D366;
    color: white;
    width: 48px;
    height: 48px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.5rem;
    margin-top: -20px;
    box-shadow: 0 4px 15px rgba(37,211,102,0.4);
  }

  /* Add padding to page so content not hidden behind bottom bar */
  body {
    padding-bottom: 70px;
  }

  /* Hide existing floating WhatsApp and Call buttons on mobile */
  .whatsapp-float,
  .call-float {
    display: none !important;
  }
}
```

**Add this bottom bar HTML to EVERY page.**

---

## Change 2 — Hero Image Slider (Swipeable)

### What it looks like
Full width image slider — swipe left/right — exactly like Clove Dental hero.

### HTML — replace current hero images section:
```html
<div class="hero-slider">
  <div class="hero-slider-track" id="heroSliderTrack">

    <div class="hero-slide">
      <img src="assets/images/hero-1.jpg" alt="Dr. Susheel Mimroth Dentistry Jaipur">
      <div class="hero-slide-content">
        <span class="hero-badge">⭐ Jaipur's Most Trusted</span>
        <h1>Premium Dental Care for a Lifelong, Confident Smile</h1>
        <a href="contact.html" class="btn-slide">Book Free Consultation →</a>
      </div>
    </div>

    <div class="hero-slide">
      <img src="assets/images/hero-2.jpg" alt="Teeth Whitening Jaipur">
      <div class="hero-slide-content">
        <span class="hero-badge">✨ Special Offer</span>
        <h1>Get 4 Shades Whiter Teeth in Just 1 Session</h1>
        <a href="service-whitening.html" class="btn-slide">See Whitening →</a>
      </div>
    </div>

    <div class="hero-slide">
      <img src="assets/images/hero-3.jpg" alt="Dental Implants Jaipur">
      <div class="hero-slide-content">
        <span class="hero-badge">🦷 Permanent Solution</span>
        <h1>Dental Implants That Feel 100% Natural</h1>
        <a href="service-implants.html" class="btn-slide">Know More →</a>
      </div>
    </div>

  </div>

  <!-- Slider dots -->
  <div class="slider-dots">
    <span class="dot active" onclick="goToSlide(0)"></span>
    <span class="dot" onclick="goToSlide(1)"></span>
    <span class="dot" onclick="goToSlide(2)"></span>
  </div>

</div>
```

### CSS:
```css
.hero-slider {
  position: relative;
  overflow: hidden;
  width: 100%;
}

.hero-slider-track {
  display: flex;
  transition: transform 0.4s ease;
}

.hero-slide {
  min-width: 100%;
  position: relative;
}

.hero-slide img {
  width: 100%;
  height: 420px;
  object-fit: cover;
  display: block;
}

@media (max-width: 768px) {
  .hero-slide img {
    height: 280px;
  }
}

.hero-slide-content {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  padding: 1.5rem;
  background: linear-gradient(transparent, rgba(0,0,0,0.7));
  color: white;
}

.hero-badge {
  background: #0A7EA4;
  color: white;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 0.75rem;
  font-weight: 600;
  display: inline-block;
  margin-bottom: 0.5rem;
}

.hero-slide-content h1 {
  font-size: 1.3rem;
  color: white;
  margin: 0.5rem 0;
  line-height: 1.4;
}

.btn-slide {
  display: inline-block;
  background: #0A7EA4;
  color: white;
  padding: 10px 20px;
  border-radius: 25px;
  font-size: 0.9rem;
  font-weight: 600;
  text-decoration: none;
  margin-top: 0.5rem;
}

/* Dots */
.slider-dots {
  position: absolute;
  bottom: 10px;
  right: 15px;
  display: flex;
  gap: 6px;
}

.dot {
  width: 8px;
  height: 8px;
  background: rgba(255,255,255,0.5);
  border-radius: 50%;
  cursor: pointer;
  transition: background 0.3s;
}

.dot.active {
  background: white;
  width: 20px;
  border-radius: 4px;
}
```

### JavaScript:
```javascript
// Hero Slider
let currentSlide = 0;
const totalSlides = 3;
const track = document.getElementById('heroSliderTrack');

function goToSlide(index) {
  currentSlide = index;
  track.style.transform = `translateX(-${index * 100}%)`;
  document.querySelectorAll('.dot').forEach((dot, i) => {
    dot.classList.toggle('active', i === index);
  });
}

// Auto slide every 4 seconds
setInterval(() => {
  currentSlide = (currentSlide + 1) % totalSlides;
  goToSlide(currentSlide);
}, 4000);

// Touch swipe support
let touchStartX = 0;
track.addEventListener('touchstart', e => touchStartX = e.touches[0].clientX);
track.addEventListener('touchend', e => {
  const diff = touchStartX - e.changedTouches[0].clientX;
  if (Math.abs(diff) > 50) {
    if (diff > 0) currentSlide = Math.min(currentSlide + 1, totalSlides - 1);
    else currentSlide = Math.max(currentSlide - 1, 0);
    goToSlide(currentSlide);
  }
});
```

---

## Change 3 — Services 3x3 Icon Grid (Like Clove Dental)

### What it looks like
Clean 3-column grid with icon + service name — exactly like Clove Dental's
"How can we help you today?" section.

### HTML — add this section after hero slider:
```html
<section class="services-icon-grid">
  <h2>How Can We Help You Today?</h2>
  <p>Select a service to know more</p>

  <div class="icon-grid">

    <a href="service-general.html" class="icon-grid-item">
      <div class="icon-box">🦷</div>
      <span>Regular Check-up</span>
    </a>

    <a href="service-whitening.html" class="icon-grid-item">
      <div class="icon-box">✨</div>
      <span>Teeth Whitening</span>
    </a>

    <a href="service-implants.html" class="icon-grid-item">
      <div class="icon-box">🔩</div>
      <span>Dental Implants</span>
    </a>

    <a href="service-braces.html" class="icon-grid-item">
      <div class="icon-box">😁</div>
      <span>Braces & Aligners</span>
    </a>

    <a href="service-rootcanal.html" class="icon-grid-item">
      <div class="icon-box">💊</div>
      <span>Root Canal</span>
    </a>

    <a href="service-kids.html" class="icon-grid-item">
      <div class="icon-box">👧</div>
      <span>Kids Dentistry</span>
    </a>

    <a href="service-general.html" class="icon-grid-item">
      <div class="icon-box">🧹</div>
      <span>Teeth Cleaning</span>
    </a>

    <a href="contact.html" class="icon-grid-item">
      <div class="icon-box">🚨</div>
      <span>Emergency Care</span>
    </a>

    <a href="services.html" class="icon-grid-item">
      <div class="icon-box">➕</div>
      <span>More Services</span>
    </a>

  </div>
</section>
```

### CSS:
```css
.services-icon-grid {
  padding: 2rem 1rem;
  background: white;
}

.services-icon-grid h2 {
  font-size: 1.4rem;
  color: #1A3C5E;
  margin-bottom: 0.3rem;
}

.services-icon-grid p {
  color: #6B7A8D;
  font-size: 0.9rem;
  margin-bottom: 1.5rem;
}

.icon-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
}

.icon-grid-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: #F7F9FC;
  border: 1.5px solid #e8edf2;
  border-radius: 16px;
  padding: 1.2rem 0.5rem;
  text-decoration: none;
  color: #1A3C5E;
  gap: 0.6rem;
  transition: all 0.2s ease;
  text-align: center;
}

.icon-grid-item:active {
  background: #e8f4fb;
  transform: scale(0.97);
}

.icon-box {
  font-size: 1.8rem;
}

.icon-grid-item span {
  font-size: 0.75rem;
  font-weight: 600;
  line-height: 1.3;
  color: #1A3C5E;
}
```

---

## Change 4 — Stats Horizontal Scroll Bar

### What it looks like
Single horizontal line — scrollable — showing all stats.
Exactly like Clove Dental's "India's Largest Dental Chain" bar.

### HTML — add after hero slider:
```html
<div class="stats-scroll-bar">
  <div class="stats-scroll-track">
    <div class="stats-scroll-item">
      <strong>5000+</strong>
      <span>Patients Treated</span>
    </div>
    <div class="stats-divider">|</div>
    <div class="stats-scroll-item">
      <strong>15+</strong>
      <span>Years of Excellence</span>
    </div>
    <div class="stats-divider">|</div>
    <div class="stats-scroll-item">
      <strong>8+</strong>
      <span>Specialist Doctors</span>
    </div>
    <div class="stats-divider">|</div>
    <div class="stats-scroll-item">
      <strong>200+</strong>
      <span>5-Star Reviews</span>
    </div>
    <div class="stats-divider">|</div>
    <div class="stats-scroll-item">
      <strong>Mon–Sat</strong>
      <span>10AM–8PM Open</span>
    </div>
  </div>
</div>
```

### CSS:
```css
.stats-scroll-bar {
  background: #1A3C5E;
  color: white;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none;
}

.stats-scroll-bar::-webkit-scrollbar {
  display: none;
}

.stats-scroll-track {
  display: flex;
  align-items: center;
  padding: 0.8rem 1rem;
  gap: 1rem;
  min-width: max-content;
}

.stats-scroll-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  white-space: nowrap;
}

.stats-scroll-item strong {
  font-size: 1rem;
  font-weight: 700;
  color: #4CAF82;
}

.stats-scroll-item span {
  font-size: 0.7rem;
  color: rgba(255,255,255,0.8);
}

.stats-divider {
  color: rgba(255,255,255,0.3);
  font-size: 1.2rem;
}
```

---

## Change 5 — Full Width Clean Form

### CSS — make form look clean and app-like:
```css
@media (max-width: 768px) {
  .booking-form-section {
    background: #F7F9FC;
    padding: 2rem 1rem;
  }

  .booking-form {
    background: white;
    border-radius: 20px;
    padding: 1.5rem;
    box-shadow: 0 4px 20px rgba(0,0,0,0.08);
  }

  .booking-form input,
  .booking-form select,
  .booking-form textarea {
    width: 100%;
    padding: 15px;
    font-size: 16px;
    border: 1.5px solid #e8edf2;
    border-radius: 12px;
    background: #F7F9FC;
    color: #1E2A38;
    box-sizing: border-box;
    margin-bottom: 1rem;
    outline: none;
    -webkit-appearance: none;
  }

  .booking-form input:focus,
  .booking-form select:focus {
    border-color: #0A7EA4;
    background: white;
  }

  .booking-form button[type="submit"] {
    width: 100%;
    padding: 1rem;
    background: #0A7EA4;
    color: white;
    font-size: 1.1rem;
    font-weight: 700;
    border: none;
    border-radius: 12px;
    cursor: pointer;
    letter-spacing: 0.5px;
  }
}
```

---

## Change 6 — General Mobile App Feel

```css
@media (max-width: 768px) {

  /* Remove all horizontal overflow */
  body, html {
    overflow-x: hidden;
    -webkit-text-size-adjust: 100%;
  }

  /* Smooth scrolling */
  html {
    scroll-behavior: smooth;
  }

  /* All sections full width no side gaps */
  section {
    padding: 2rem 1rem;
    margin: 0;
  }

  /* Section headings */
  section h2 {
    font-size: 1.4rem;
    font-weight: 700;
    color: #1A3C5E;
    margin-bottom: 0.4rem;
  }

  /* Cards look like app cards */
  .card,
  .service-card,
  .doctor-card,
  .blog-card {
    border-radius: 16px;
    box-shadow: 0 2px 12px rgba(0,0,0,0.07);
    overflow: hidden;
  }

  /* All images cover their container */
  img {
    max-width: 100%;
    height: auto;
    display: block;
  }

  /* Tap highlight removal */
  * {
    -webkit-tap-highlight-color: transparent;
  }

  /* Navbar sticky */
  .navbar {
    position: sticky;
    top: 0;
    z-index: 1000;
    background: white;
    box-shadow: 0 2px 10px rgba(0,0,0,0.08);
    padding: 1rem 1.2rem;
  }
}
```

---

## Pages to Update

Add sticky bottom bar HTML to ALL pages:
- index.html ← most important
- about.html
- services.html
- contact.html
- doctors.html
- gallery.html
- faq.html
- blog.html
- All service sub-pages
- thankyou.html
- 404.html

---

## Testing Checklist

Test on real Android phone:

- [ ] Bottom bar visible on every page
- [ ] Bottom bar "Book Now" goes to contact page
- [ ] Bottom bar "WhatsApp" opens WhatsApp
- [ ] Bottom bar "Call" dials number
- [ ] Hero slider auto-plays every 4 seconds
- [ ] Hero slider swipeable left and right
- [ ] Services icon grid 3 columns visible
- [ ] Stats bar horizontally scrollable
- [ ] Form inputs full width, no zoom on tap
- [ ] No horizontal scroll on any page
- [ ] Navbar sticky at top while scrolling

---

*Dr. Susheel Mimroth Dentistry | Mobile App Style UI | April 2026*