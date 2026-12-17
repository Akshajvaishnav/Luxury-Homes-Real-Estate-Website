# LUXURY HOMES — Real Estate Landing Website

A responsive, SEO-friendly real estate landing page built for **LUXURY HOMES** (*Independent Authorized Channel Partner* marketing residential properties in Noida, Greater Noida West, and NCR).

## Project Structure

- `index.html` — Semantic HTML5 sections (Sticky Identity & RERA Header, Hero + Enquiry Form, About Us, Featured Projects, Project Overview, Floor Plans, Price List, Amenities, Gallery, Location & Connectivity, Contact Us, Footer & Disclaimers, plus Modals & Floating WhatsApp).
- `css/styles.css` — Dark Navy Blue (`#0A192F`), White (`#FFFFFF`), and Elegant Gold (`#C9A24B`) luxury visual theme with desktop, tablet, and mobile responsiveness.
- `js/site-config.js` — **Central Editable Configuration** for all business details, RERA placeholders, QR code image path, featured projects, floor plans, price list, gallery, and connectivity highlights.
- `js/app.js` — Hydrates editable config into the page, handles floor plan/gallery filters, zoom lightbox, project detail modals, RERA QR preview modal, form validation, and WhatsApp integration.
- `assets/` — Architectural renderings, illustrative floor plan SVGs, schematic NCR connectivity map SVG, and editable RERA QR placeholder SVG.

## How to Update Editable Placeholders

Open `js/site-config.js` and update:

1. **RERA Number & QR Code** (`rera`):
   - `projectReraNumber` — Replace `"UPRERAPRJXXXXXX (Placeholder)"` with the actual project RERA number.
   - `projectReraQrImage` — Place your official QR image in `assets/` (e.g., `assets/actual-rera-qr.png`) and update this path.
   - `channelPartnerReraNumber` — Replace with your Channel Partner RERA registration ID.
2. **Contact & WhatsApp** (`brand`):
   - Update `phoneDisplay`, `phoneHref`, `whatsappNumber`, `email`, and `officeAddress`.
3. **Projects, Overview, Floor Plans & Pricing**:
   - Update `projects`, `projectOverview`, `floorPlans`, `priceList`, and `locationAdvantages` with official developer details before publishing.

## Local Preview

Open `index.html` directly in a browser, or run a local server:

```bash
cd luxury-homes
python3 -m http.server 8080
```
