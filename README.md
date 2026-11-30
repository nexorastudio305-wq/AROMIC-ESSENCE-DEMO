# Aromic Essence demo

A responsive product catalogue demo with scented candles, pouched room fresheners, sample prices, product photos, Add to Bag, Buy Now, demo sign-up/login, editable profile, and WhatsApp order handoff.

## Before publishing
1. Open `script.js`.
2. Replace `91XXXXXXXXXX` in `OWNER_WHATSAPP` with the owner's WhatsApp number in international format (digits only, e.g. `919876543210`).
3. Replace sample product names/prices and candle image URLs with the client's confirmed catalogue and photos.
4. Upload the complete folder to GitHub Pages. Keep the `assets` folder alongside `index.html`, `style.css`, and `script.js` so the pouch photos load.

## Demo account warning
The sign-up/login is a front-end demonstration using browser `localStorage`. It is not secure authentication and does not sync between devices. Do not collect real customer passwords or rely on it for production. Connect a backend such as Supabase with Row Level Security before using real customer accounts.

No online payment or delivery charge feature is included. Orders are sent to the owner's WhatsApp for confirmation.
