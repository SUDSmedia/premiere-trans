# Vegas All Nite - Wix Recreation Guide

This guide will help you recreate the Vegas All Nite website in Wix using the clone as a reference.

## 📁 Downloaded Images

All images have been downloaded to `public/images/` folder:
- `hero-background.png` - Main hero section background
- `logo.jpeg` - Vegas All Nite logo
- `dayclubs.jpeg` - Dayclubs & Nightclubs card
- `club-hopper.png` - Club Hopper card
- `bachelor.png` - Bachelor/Bachelorette card
- `vegas-sign.jpeg` - Welcome to Las Vegas sign
- `gallery-1.jpeg` through `gallery-4.webp` - Gallery images
- `party-photo.jpeg` - Testimonial section image
- `vegas-skyline.jpeg` - Final CTA background

**To access these images:** Navigate to `vegas-all-nite-clone/public/images/` folder and upload them to your Wix Media Library.

---

## 🎨 Design Specifications

### Colors
- **Background:** Black (#000000)
- **Text:** White (#FFFFFF)
- **Accent Color:** Light tan/beige (#dbcbc4)
- **Borders:** White (#FFFFFF)

### Typography
- **Headings:** Bold, Sans-serif (Arial Black, Montserrat Bold, or similar)
- **Body Text:** Regular Sans-serif (Arial, Open Sans, or similar)
- **Spacing:** Wide letter spacing for headings

### Layout
- **Max Width:** 1200px for content containers
- **Padding:** Generous spacing (60-80px vertical, 20-40px horizontal)
- **Responsive:** Mobile-first design

---

## 📋 Section-by-Section Guide

### 1️⃣ HEADER (Sticky Navigation)

**Wix Setup:**
1. Add a **Header** container (make it sticky)
2. Set background to **White** with black text
3. Add logo text: "VEGAS ALL NITE" (bold, 24px)

**Navigation Menu:**
- VIP PACKAGES
- ABOUT US
- BOOK NOW

**Social Icons (Right side):**
- Instagram, Facebook, Twitter, TripAdvisor, Yelp
- Add hamburger menu icon for mobile

**Settings:**
- Make header sticky (scroll with page)
- Set z-index to stay on top

---

### 2️⃣ HERO SECTION

**Wix Setup:**
1. Add a **Strip/Section** (full viewport height ~100vh)
2. Upload `hero-background.png` as background
3. Set background to **Cover** with dark overlay (40% black)

**Content:**
1. Add logo image (`logo.jpeg`) centered, width ~300px
2. Add heading (centered):
   - Text: "EXPERIENCE LAS VEGAS LIKE A TRUE INSIDER"
   - Font: Bold, 48-72px
   - Color: White
3. Add button:
   - Text: "BOOK YOUR EXPERIENCE"
   - Style: Transparent background, white border (2px), white text
   - Hover: White background, black text
   - Link to: #booking-form or contact page

---

### 3️⃣ SERVICES SECTION

**Wix Setup:**
1. Add a **Section** with black background
2. Add heading: "VEGAS ALL NITE"
3. Add subheading: "PREMIER CONCIERGE AND VIP SERVICE PROVIDER"
4. Both in tan color (#dbcbc4)

**Service Cards (3 columns):**
Create 3 cards side-by-side:

**Card 1: Dayclubs & Nightclubs**
- Image: `dayclubs.jpeg`
- Border: White 1px
- Title: "DAYCLUBS & NIGHTCLUBS" (white text on black background)
- Hover effect: Scale up slightly

**Card 2: Club Hopper**
- Image: `club-hopper.png`
- Same styling as Card 1

**Card 3: Bachelor & Bachelorette**
- Image: `bachelor.png`
- Same styling as Card 1

**Mobile:** Stack cards vertically

---

### 4️⃣ LUXURY SERVICES SECTION

**Wix Setup:**
1. Add a **Section** with black background
2. Create 2-column layout

**Left Column:**
- Add image: `vegas-sign.jpeg`
- Make it large and prominent

**Right Column:**
1. Heading: "LUXURY TAILORED SERVICES" (tan color)
2. Paragraph text (gray #D3D3D3):
   ```
   Whether you're an everyday visitor or a discerning client seeking luxury
   experiences, we specialize in curating personalized services for individuals
   and their guests. From customized itineraries to tailored experiences, we
   ensure your Las Vegas visit is nothing short of exceptional.
   ```
3. Add button:
   - Text: "LEARN MORE ABOUT US"
   - Style: Same as hero button
   - Link to: About page

**Mobile:** Stack image on top, text below

---

### 5️⃣ PHOTO GALLERY

**Wix Setup:**
1. Add a **Section** with black background
2. Add 4-column grid (2 columns on mobile)

**Images:**
- `gallery-1.jpeg`
- `gallery-2.jpeg`
- `gallery-3.jpeg`
- `gallery-4.webp`

**Styling:**
- Hover effect: Slight zoom (scale 1.1)
- Gap between images: 16px

**Below Gallery:**
- Add button: "FULL GALLERY"
- Same styling as other buttons
- Link to: Gallery page

---

### 6️⃣ TESTIMONIALS SECTION

**Wix Setup:**
1. Add a **Section** with black background
2. Heading: "UNPARALLELED SERVICE AND EXPERTISE"
3. Create 2-column layout

**Left Column:**
- Add image of people celebrating (from original site or `party-photo.jpeg`)

**Right Column:**
- Testimonial quote (italic, 18px):
  ```
  "Just the best! Quality and quantity, the greatest way to see, experience,
  and enjoy Vegas! Thank you for such extraordinary service and exemplary care!"
  ```
- Name: "SHAYNA E." (bold, centered)
- Add TripAdvisor and Yelp icons below

**Optional:** Add carousel/slider for multiple testimonials

---

### 7️⃣ FINAL CTA SECTION

**Wix Setup:**
1. Add a **Strip/Section** (large, ~400px height)
2. Upload `vegas-skyline.jpeg` as background
3. Add dark overlay (50% black)

**Content (centered):**
1. Heading: "GET THE VIP EXPERIENCE WITH VEGAS ALL NITE"
   - Font: Bold, 36-48px
   - Color: White
2. Add button:
   - Text: "BOOK YOUR EXPERIENCE"
   - Same styling as hero button

---

### 8️⃣ FOOTER

**Wix Setup:**
1. Add a **Footer** with black background
2. Border-top: 1px gray

**3-Column Layout:**

**Left:**
- Logo text: "VEGAS ALL NITE" (bold)

**Center:**
- Copyright: "© 2025 VEGAS ALL NITE - ALL RIGHTS RESERVED."
- Small text: "SITE BY WWW.SKC.AGENCY"
- Gray color (#808080)

**Right:**
- Social media icons (same as header)

---

## 📱 Mobile Responsive Settings

### Breakpoints in Wix:
- Desktop: 1200px+
- Tablet: 768px - 1199px
- Mobile: Below 768px

### Mobile Adjustments:
1. **Header:** Show hamburger menu, hide desktop nav
2. **Hero:** Smaller heading (32-40px), logo width 200px
3. **Services:** Stack cards vertically
4. **Luxury Section:** Stack image above text
5. **Gallery:** 2 columns instead of 4
6. **Testimonials:** Stack vertically
7. **Footer:** Stack all columns vertically

---

## 🔗 Adding Contact/Booking Form

### Method 1: Wix Forms
1. Go to **Add** → **Contact & Forms** → **Contact Form**
2. Customize fields:
   - Name (required)
   - Email (required)
   - Phone (required)
   - Preferred Date (date picker)
   - Number of Guests (number)
   - Service Type (dropdown):
     - Dayclubs & Nightclubs
     - Club Hopper
     - Bachelor/Bachelorette Party
     - Transportation
     - VIP Dining
     - Custom Package
   - Additional Details (textarea)
3. Style form to match site (black bg, white borders)
4. Link all "BOOK NOW" buttons to this form

### Method 2: Popup/Lightbox
1. Create form in a lightbox
2. Add buttons throughout site that open the lightbox
3. Style lightbox with black background and white text

---

## 🎨 Customization Ideas

### Color Scheme Variations:
1. **Elegant Gold:** Keep black, change tan to gold (#FFD700)
2. **Royal Purple:** Black background, purple accents (#8B00FF)
3. **Luxury Red:** Black background, red accents (#DC143C)
4. **Miami Vice:** Dark blue/teal gradients

### Content Customization:
- Update service names to match your offerings
- Change testimonials to your actual reviews
- Update gallery with your own photos
- Modify CTA text to be more specific

---

## ✅ Pre-Launch Checklist

- [ ] All images uploaded and optimized
- [ ] Navigation links work correctly
- [ ] Contact form connected to email
- [ ] Mobile responsive on all devices
- [ ] Social media links updated
- [ ] SEO settings configured
- [ ] All buttons have hover effects
- [ ] Page load speed optimized
- [ ] Tested on Chrome, Safari, Firefox
- [ ] Tested on iPhone and Android

---

## 📞 Support

Need help? Reference the live Next.js clone for visual guidance:
- Preview URL: Available in your Same workspace
- All images: `vegas-all-nite-clone/public/images/`

---

## 🚀 Quick Start Steps

1. **Create Wix Site:** Choose blank template
2. **Upload Images:** All from `public/images/` folder
3. **Set Colors:** Black background, white text throughout
4. **Build Sections:** Follow this guide section-by-section
5. **Add Forms:** Connect booking form to buttons
6. **Mobile Test:** Check all breakpoints
7. **Publish!** 🎉

---

**Estimated Time:** 4-6 hours for complete build
**Difficulty:** Intermediate (Wix drag-and-drop makes it easier!)
