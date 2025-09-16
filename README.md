## Gamified Learning Platform (Rural India)

A responsive, cartoonish, and colorful static website built with Tailwind CSS. Designed for rural Indian kids with an emphasis on fun learning.

### Tech
- Tailwind CSS (no framework needed)
- Vanilla JavaScript
- Static HTML pages

### Run locally (quick start)
1. Install Node.js (v18+ recommended).
2. Install dependencies:
   ```bash
   npm install
   ```
3. Build Tailwind once (or run watch):
   ```bash
   npm run build
   # or for live rebuilds
   npm run dev
   ```
4. Serve the site (from project root):
   ```bash
   npm start
   ```
   Then open `http://localhost:8000/src/pages/home.html`.

### Project Structure
```
/public           # images and generated tailwind.css
/src
  /pages          # html pages
  /scripts        # javascript files
  /styles         # tailwind input css
```

### Tailwind Custom Theme
- Colors: brand.yellow, brand.green, brand.orange, brand.dark
- Fonts: Baloo 2 (display), Poppins (body)
- Extras: shadow-cartoon, rounded-bubble

### Notes
- You can also open pages directly via file:// after running `npm run build` since CSS is written into `/public/tailwind.css`.
- Replace placeholder images in `/public` as needed.


