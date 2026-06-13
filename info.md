# CHANGE.MD — Dr. Susheel Mimroth Dentistry
**For:** Antigravity  
**By:** Harsh / Forge AI  
**Date:** June 9, 2026  
**Version:** Final

---

## 1. CLINIC DETAILS — Replace Everywhere

| Field | Value |
|-------|-------|
| Clinic Name | Dr. Susheel Mimroth Dentistry |
| Existing Clinic Name | Shubham Dental Clinic |
| Tagline | Blending Art, Skill & Precision |
| Address | Maharana Pratap Circle, 171/06, Haldighati Marg, Opp. Mewar Apartment, Sector 17, Pratap Nagar, Jaipur, Rajasthan 302033 |
| Plus Code | RR6J+9G Jaipur, Rajasthan |
| Reception Phone | +91 8209677176 |
| Doctor WhatsApp | +91 9602111888 (Dr. Susheel — WhatsApp only) |
| Email | mrdulpir@gmail.com |
| Domain | drausheelmimroth.com |
| Mon–Sat Hours | 10:00 AM – 1:30 PM & 4:00 PM – 8:00 PM |
| Sunday Hours | 10:30 AM – 1:00 PM (Emergency only) |
| Social Media | Instagram, Facebook, YouTube |

---

## 2. js/config.js

```js
CLINIC_NAME: "Dr. Susheel Mimroth Dentistry"
CLINIC_PHONE_RECEPTION: "+91 8209677176"
CLINIC_PHONE_DOCTOR: "+91 9602111888"
CLINIC_WHATSAPP: "919602111888"
CLINIC_EMAIL: "mrdulpir@gmail.com"
CLINIC_ADDRESS: "Maharana Pratap Circle, 171/06, Haldighati Marg, Opp. Mewar Apartment, Sector 17, Pratap Nagar, Jaipur, Rajasthan 302033"
CLINIC_PLUS_CODE: "RR6J+9G"
CLINIC_HOURS_WEEKDAY: "10:00 AM – 1:30 PM & 4:00 PM – 8:00 PM"
CLINIC_HOURS_SUNDAY: "10:30 AM – 1:00 PM (Emergency)"
CLINIC_DOMAIN: "https://drausheelmimroth.com"
```

---

## 3. js/form.js (EmailJS)

```js
to_email: "mrdulpir@gmail.com"
// Update reply_to and from_name in template params too
```

---

## 4. manifest.json

```json
{
  "name": "Dr. Susheel Mimroth Dentistry",
  "short_name": "Dr. Mimroth",
  "start_url": "https://drausheelmimroth.com"
}
```

---

## 5. robots.txt

```
Sitemap: https://drausheelmimroth.com/sitemap.xml
```

---

## 6. sitemap.xml

- Replace all existing domain URLs → `https://drausheelmimroth.com/...`

---

## 7. Doctor Info — Replace on All Pages

| Field | Value |
|-------|-------|
| Full Name | Dr. Susheel Mimroth |
| Qualification | BDS, MDS (Endodontics) |
| Specialization | Root Canal Treatment, Restorative Dentistry, Aesthetic Dentistry, Endodontics |
| Experience | 15 Years |
| Registration No. | RA-0441 |
| Bio | Dr. Susheel Mimroth is an experienced Restorative & Endodontic Specialist with over 15 years of clinical practice. Dedicated to ethical, patient-centered dentistry, he focuses on preserving natural teeth, restoring function, and enhancing smiles through precision-driven treatment. |
| Photo | ⚠️ PENDING from client |

**Remove** fake doctors: Dr. Anika, Dr. Priya, Dr. Rahul, Dr. Siddharth — from `doctors.html`, `about.html`, `index.html`

---

## 8. Services — Keep Only These 6

1. Root Canal Treatment (Advanced RCT) → `service-rootcanal.html` — **flagship**
2. Restorative Dentistry → `service-general.html`
3. Smile Designing / Cosmetic Dentistry
4. Dental Implants → `service-implants.html`
5. Dental Veneers & Laminates
6. Kids Dental Care → `service-pediatric.html`

**Remove / hide:** `service-whitening.html`, `service-orthodontics.html` (not confirmed by client)

---

## 9. Page Changes

### index.html
- Hero headline → *"Blending Art, Skill & Precision"*
- Hero subtext → Dr. Susheel Mimroth, 15 years, Jaipur
- Hero CTA → `contact.html` + WhatsApp `https://wa.me/919602111888`
- Stats → "15+ Years Experience"
- Services grid → 6 services only
- Contact strip → Reception: `+91 8209677176` | Email: `mrdulpir@gmail.com`
- Footer → all updated clinic details

### about.html
- Clinic name + tagline updated
- Doctor section → Dr. Susheel Mimroth only
- Address → Pratap Nagar full address

### doctors.html
- Remove all fake doctor cards
- Single card: Dr. Susheel Mimroth — BDS, MDS (Endodontics), 15 Yrs, RA-0441

### doctor-profile.html
- Full name, qualifications, specializations, bio, reg. no. RA-0441
- Photo → placeholder until client sends

### contact.html
- Full address block with Plus Code
- Reception: `+91 8209677176` (primary CTA)
- WhatsApp: `https://wa.me/919602111888`
- Email: `mrdulpir@gmail.com`
- Hours table: Mon–Sat 10 AM–1:30 PM & 4–8 PM | Sun 10:30 AM–1 PM
- Google Maps embed → Plus Code: `RR6J+9G` or "Shubham Dental Clinic, Pratap Nagar, Jaipur"

### membership-plans.html
- Hide from nav OR add "Coming Soon" — no data from client yet

### thankyou.html
- Contact number → `+91 8209677176`

### privacy-policy.html
- Clinic name + email updated throughout

### 404.html
- Clinic name updated

---

## 10. All HTML Pages — Title & Meta

| Page | `<title>` | `<meta name="description">` |
|------|-----------|------------------------------|
| index.html | Dr. Susheel Mimroth Dentistry – Jaipur | Expert Root Canal, Smile Design & Dental Implants in Pratap Nagar, Jaipur. 15+ Years Experience. |
| about.html | About Us – Dr. Susheel Mimroth Dentistry | Meet Dr. Susheel Mimroth, BDS MDS Endodontics specialist in Jaipur with 15 years of experience. |
| services.html | Dental Services – Dr. Susheel Mimroth | Root Canal, Implants, Smile Designing, Veneers & Kids Dental Care in Jaipur. |
| doctors.html | Our Doctor – Dr. Susheel Mimroth | Dr. Susheel Mimroth – Endodontics & Restorative Dentistry Specialist, Jaipur. |
| contact.html | Contact Us – Dr. Susheel Mimroth Dentistry | Visit us at Pratap Nagar, Jaipur. Call +91 8209677176 for appointments. |
| All others | [Page Name] – Dr. Susheel Mimroth Dentistry | [Relevant description with Jaipur/Pratap Nagar keyword] |

---

## 11. Pending — Waiting on Client

- [ ] Doctor professional photo
- [ ] Clinic logo (SVG/PNG)
- [ ] Google Maps embed link (can use Plus Code RR6J+9G as fallback)
- [ ] Clinic interior/exterior photos
- [ ] Before & After patient photos (with consent)
- [ ] 5–10 patient testimonials
- [ ] Membership plan details
- [ ] Social media profile links/handles
- [ ] EmailJS Service ID + Template ID
- [ ] Booking method (phone / form / calendly?)

---

*Prepared by Harsh / Forge AI — June 9, 2026*