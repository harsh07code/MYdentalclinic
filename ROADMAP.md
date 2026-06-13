# Dr. Susheel Mimroth Dentistry - Development Roadmap

This document outlines the actionable phases to implement the required changes detailed in `change10.md` and synthesized in `AI_CONTEXT.md` / `project_blueprint.md`.

## Phase 1: Critical Workflow & Terminology Overhaul (High Priority)
**Goal:** Fix the core logic and update language from "booking" to "requesting."

- [ ] **1.1 Global Terminology Audit:**
    - [ ] Update `index.html` buttons and headers to "Request Appointment".
    - [ ] Update `contact.html`, `about.html`, `services.html` and blog pages similarly.
    - [ ] Ensure no "confirmed" language remains in the booking context.
- [ ] **1.2 Disclaimer Injection:**
    - [ ] Add Form Disclaimer to `index.html`: "Preferred date and time are subject to availability. Final confirmation will be provided by the clinic reception team."
    - [ ] Add Form Disclaimer to `contact.html`.
- [ ] **1.3 Thank You Page Redesign (`thankyou.html`):**
    - [ ] Update content to reflect the "appointment request received" status and set staff-call expectations.
- [ ] **1.4 EmailJS/WhatsApp Logic Update (`js/form.js` / `js/main.js`):**
    - [ ] Update the `wa.me` text link logic to pre-fill with "request" language.
    - [ ] Update the floating WhatsApp button link.
    - [ ] Redesign EmailJS HTML template for staff email notifications for better readability.

## Phase 2: Form Robustness, UX & Anti-Spam (High/Medium Priority)
**Goal:** Improve data quality and prevent duplicate submissions.

- [ ] **2.1 Phone Validation Enforcement (`js/form.js`):**
    - [ ] Make phone number mandatory in all HTML forms.
    - [ ] Add JS validation for phone number length and format.
    - [ ] Show clear inline/toast error messages.
- [ ] **2.2 Form Submission State Management:**
    - [ ] Disable submit button upon click.
    - [ ] Change button text to "Requesting..." or show a spinner.
    - [ ] Re-enable on error, redirect on success.
- [ ] **2.3 Mobile UX Audit:**
    - [ ] Ensure tappable areas (buttons, phone links, wa float) are large enough and functional on small screens.

## Phase 3: Essential Contact Info Updates (Medium Priority)
**Goal:** Make contact information foolproof and accessible.

- [ ] **3.1 Emergency Contact Integration:**
    - [ ] Add "Emergency Dental Support" prominently to Homepage (`index.html`).
    - [ ] Add "Emergency Dental Support" to Contact Page (`contact.html`).
- [ ] **3.2 Contact Page Improvements (`contact.html`):**
    - [ ] Fix the "Visit Us" button to ensure it opens Google Maps in a new tab (`target="_blank"`).
    - [ ] Add clear Clinic Hours directly below the map section.
