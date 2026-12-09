# GreenBasket — Fresh. Organic. Delivered.

GreenBasket is a responsive organic grocery shopping prototype inspired by the supplied three-phone reference: a sign-in screen, a green dashboard with a flash deal and featured products, and a clean organic market listing.

## Tech stack

- HTML5
- CSS3
- Vanilla JavaScript
- Node.js
- Express.js

No React, frontend framework, bundler or database is required.

## Features

- Three-device inspired login, dashboard and organic market screens.
- Demo email/password sign-in backed by an Express endpoint.
- Product catalogue with fruits, vegetables, pantry and bakery categories.
- Search products by name, category, origin or description.
- Organic-only filter.
- Flash deal banner and featured product cards.
- Product quick-view modal with origin, rating and description.
- Basket with add, quantity update and remove controls.
- Checkout form with server-side validation.
- Demo order creation and order listing endpoint.
- Responsive mobile, tablet and desktop layouts.

## Run locally

Requires Node.js 18 or newer.

```bash
git clone https://github.com/jayDevCodes/GreenBasket-.git
cd GreenBasket-
npm install
npm start
```

Open **http://localhost:3000**.

For development with automatic server restart:

```bash
npm run dev
```

## API endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/health` | API health check |
| POST | `/api/auth/login` | Validate demo email/password and return a demo token |
| GET | `/api/profile` | Demo profile |
| GET | `/api/categories` | Product categories |
| GET | `/api/deals` | Flash deals |
| GET | `/api/products` | Product list, search, category, organic filter and sorting |
| GET | `/api/products/:id` | One product |
| GET | `/api/featured` | Featured products |
| GET | `/api/cart` | Basket contents and subtotal |
| POST | `/api/cart` | Add a product |
| PATCH | `/api/cart/:productId` | Update item quantity |
| DELETE | `/api/cart/:productId` | Remove an item |
| POST | `/api/orders` | Validate and create a demo order |
| GET | `/api/orders` | List demo orders |

## Demo sign-in

The screen is prefilled for convenience:

- Email: `alex@email.com`
- Password: `freshbasket123`

The API checks the email format and a minimum password length. It does not authenticate a real account.

## Project structure

```
.
├── package.json
├── server.js
├── public
│   ├── index.html
│   ├── styles.css
│   └── app.js
├── README.md
└── .gitignore
```

## Demo limitations

Product listings, prices, stock, origins and deals are sample content. Basket and orders are stored in Express server memory and reset when the server restarts. The login endpoint is a demo only: it does not verify credentials against an account database or implement production sessions. Checkout creates a demo order; it does not collect payment or arrange real grocery delivery. Production use requires persistent storage, secure authentication, verified supplier/inventory data, delivery integrations and a payment provider.

## License

No license has been specified yet.
