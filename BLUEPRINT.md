# Dr. Susheel Mimroth Dentistry — Project Blueprint

**Version:** 2.0 (April 2026)
**Status:** Active Execution Phase
**Source Materials:** `change10.md`, `change11.md`, Comprehensive Blueprint v1.0

This document serves as the master blueprint for the ongoing updates to the Dr. Susheel Mimroth Dentistry website. It synthesizes recent requirement changes into a clear, actionable plan focusing on operational robustness, user experience, and clinic staff workflow.

---

## 1. Core Philosophy: "Request" vs "Booking"
The fundamental shift in the website's logic is moving from an "instant booking confirmation" model to an "appointment request" model. 

*   **Terminology:** All patient-facing language must explicitly state "Request Appointment", "Appointment Request Received", etc. No language should imply a guaranteed slot.
*   **Disclaimers:** Forms and success messages must include: *"Preferred date and time are subject to availability. Final confirmation will be provided by the clinic reception team."*
*   **Thank You Page:** Must reflect the "request received" status and set correct expectations regarding staff follow-up.

---

## 2. Staff-Side Communication & EmailJS (CRITICAL)
Currently, the system only notifies the patient. The workflow must be dual-channel to ensure clinic staff are immediately alerted to new requests without mixing patient and staff contexts.

*   **Dual EmailJS Dispatch:** 
    *   *Action 1:* Send auto-reply to the patient (existing).
    *   *Action 2:* Send a professionally formatted notification to the clinic staff (`reception@brightsmile.in`).
*   **Staff Email Format:** Must include Patient Name, Phone, Email, Service Needed, Preferred Date/Time, Notes, Submission Time, and a one-click WhatsApp quick-link (`https://wa.me/91[Phone]`).
*   **Duplicate Prevention:** Disable the submit button during processing (show a spinner) to prevent multiple submissions of the same request.

---

## 3. Form UI Redesign & UX (MEDIUM PRIORITY)
The appointment form must match the premium design system (Deep Blue `#1A3C5E` / Teal `#0A7EA4`) and incorporate robust validation.

*   **Visual Overhaul:** Move away from the generic form look to a structured, two-column layout (Info Panel on the left, Form Card on the right) with clear icons and styling.
*   **Mandatory Fields:** Phone number is the primary contact method and MUST be mandatory, with JS validation enforcing correct length and format.
*   **Anti-Spam:** Include a hidden honeypot field (`_honey`).
*   **Email Verification:** Explicitly NOT required to reduce friction.

---

## 4. Mobile Performance & Responsiveness (CRITICAL)
The website must perform optimally and display correctly on mobile devices.

*   **Touch Targets:** Ensure all buttons, links, and form inputs meet a minimum touch target size of `44px`.
*   **Responsive Grids:** Ensure hero, services, doctors, and pricing grids collapse to a single column on mobile screens (`max-width: 768px`).
*   **Floating Elements:** Prevent overlapping issues with floating WhatsApp/Call buttons on smaller screens.
*   **iOS Zoom Prevention:** Ensure all form inputs have a minimum `font-size: 16px` to prevent automatic zooming on iOS Safari.

---

## 5. Loading Speed & Technical SEO (CRITICAL)
Page load times must be minimized to achieve 90+ Lighthouse performance scores.

*   **Script Loading:** Defer all JS (`gsap.min.js`, `ScrollTrigger.min.js`, `email.min.js`, `main.js`, `form.js`) and move them to the bottom of the `<body>`.
*   **Font Optimization:** Load Google Fonts asynchronously.
*   **Image Optimization:** Serve images in WebP format. Ensure hero images are eagerly loaded, while below-the-fold images use `loading="lazy"`.
*   **Animation Efficiency:** Use `will-change` sparingly for GSAP animations, removing the property upon animation completion to free GPU memory.
*   **Caching:** Implement `netlify.toml` for optimal asset caching headers.

---

## 6. Essential Contact Integrations
Contact information must be foolproof and easily accessible across the site.

*   **Emergency Contact:** Prominently display "Emergency Dental Support" (with the clinic phone number) on the Homepage and Contact page.
*   **Visit Us Button:** The button on the Contact page must open Google Maps in a new tab (`target="_blank"`).
*   **Working Hours:** Clearly display the clinic's operating hours directly below the Google Map on the Contact page.
