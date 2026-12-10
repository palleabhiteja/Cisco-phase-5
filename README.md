# Crave

A responsive food-ordering web application built with React JavaScript, Vite, plain CSS, and Lucide icons. The same application adapts to desktop, tablet, and mobile browsers; it is not a native Android or iOS application.

## Run locally

Install Node.js 22 or newer, then run:

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. To test on a phone, connect it to the same Wi-Fi and open the Network URL printed in the terminal.

```sh
npm run build
npm run preview
```

For this development session, a temporary Node.js runtime was downloaded to `/tmp/node-v22.16.0-darwin-arm64`. If Node.js is not installed system-wide, enable that runtime in your current terminal first:

```sh
export PATH="/tmp/node-v22.16.0-darwin-arm64/bin:$PATH"
```

The temporary runtime may be removed by macOS, so install Node.js normally for ongoing development.

## Features

- Restaurant, cuisine, and dish-name search.
- Cuisine categories, rating and delivery-time filters, vegetarian restaurants, offers, and sorting.
- Restaurant menus, item quantities, cart totals, delivery fees, and the CRAVE50 discount.
- Saved restaurants, local profile, delivery neighborhood selection, and persistent cart state.
- Responsive mobile navigation and a quick-access mobile cart.
- Keyboard-accessible dialogs, Escape to close, and reduced-motion support.

## Demo boundaries

This is a frontend-only prototype with illustrative restaurant listings, menus, prices, dietary labels, distances, offers, and delivery estimates. Images are representative photographs, not actual menu-item photography. There is no backend, real account authentication, payment processing, live delivery tracking, or actual order placement. Checkout is explicitly labeled as a demo. Profile, favorites, cart, and delivery neighborhood are stored only in this browser's localStorage; do not enter sensitive information.

Food photographs are loaded from Unsplash and fonts from Google Fonts, so those assets require internet access. React and icons are bundled locally in the production build.
