# Sarab – React (Create React App)

The Sarab restaurant template split into one JSX file per component, running on Create React App.
Only markup and styling are included; no behaviour (no state, scripts or animations).

## Run
```
npm install
npm start
```

## Order email (EmailJS)
Copy `.env.example` to `.env` and fill in the Service ID, Template ID, and Public Key from your EmailJS account. Configure the EmailJS template's recipient as `{{to_email}}` and use `customer_name`, `customer_email`, `customer_phone`, `delivery_address`, `notes`, `order_items`, and `order_details` in the message. Order notifications are addressed to aneekahamed58@gmail.com. Restart the dev server after changing environment variables.

## Build
```
npm run build
```

## Structure
- `public/index.html` – HTML shell (Google Fonts link lives here)
- `public/img/` – images (referenced as `/img/...`)
- `src/index.js` – entry point; imports the global CSS
- `src/App.jsx` – assembles the page
- `src/components/` – one file per component
- `src/assets/css/` – original template CSS (Bootstrap, Font Awesome, Swiper, style.css)
- `src/assets/webfonts/` – Font Awesome fonts
