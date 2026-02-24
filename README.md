# STILE ENERGY LPG Website

Static multi-page website for **STILE ENERGY LPG (Nigeria)** built as a serverless frontend.

## Pages

- `index.html` – Home page (services, future goals, app download section)
- `services.html` – Services and online order page (pickup/delivery + card/COD + accessories catalogue/order)
- `accessories.html` – Dedicated accessories shop page with product images, add-to-cart, and checkout form (pickup/home delivery, address capture, card/COD)
- `admin.html` – Admin panel to view/manage orders, products, services, customers, stats, and business settings
- `gallery.html` – Gallery page (media showcase + browser-only upload preview)
- `contact.html` – Contact page (company details + request form)

## Theme

- Primary brand style: **Orange and White**

## Run Locally

Open `index.html` directly in your browser, or use a lightweight static server:

```bash
python3 -m http.server 8080
```

Then visit: `http://localhost:8080`

## Notes

- This is a serverless static site (no backend/database).
- Gallery "upload" is a local browser preview and does not persist files online.
