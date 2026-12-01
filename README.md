# MindFull Photography

Responsive multi-page product catalogue website built with HTML, CSS and vanilla JavaScript.

## Pages
- `index.html` — homepage and category navigation
- `albums.html` — album styles and photo-count pricing
- `frames.html` — photo frame sizes and prices
- `calendars.html` — calendar products
- `polaroids.html` — Polaroid print products
- `combos.html` — family, friends, teacher, department and premium combos
- `product.html?id=...` — product details and enquiry preparation

## Run locally
Open the folder in VS Code and use Live Server on `index.html`, or run:
```powershell
py -m http.server 5500
```
Then visit http://localhost:5500.

## Current scope
- Separate category pages
- Catalogue product and combo listings
- Individual product detail view
- Enquiry form that prepares a copyable message
- Responsive navigation and layouts

## Important catalogue notes
- The supplied catalogue shows both ₹99 and ₹100 for 10 Polaroid photos; the site flags this for confirmation.
- Album add-on prices are not listed in the catalogue.
- The Journey Book is marked contact for price in selected combos.
- The Teacher's Memories Combo 3 base price is not clearly shown.
- The enquiry form currently prepares a message locally; it does not submit an order. Connect the official phone, email, WhatsApp or backend order endpoint before accepting live orders.
- Product imagery is temporary remote imagery and should be replaced with company-approved photos.
