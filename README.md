# Cora Demo Shop 🛍️

A demo storefront that showcases the **Cora virtual card** flow. AI agents (like Claude) can browse products, purchase a Cora VCC, and use it to checkout.

## The Flow

```
Claude: "Find me red hoodies under $10 and buy one"
  │
  ├─ GET  /api/products?q=red+hoodie&maxPrice=10  → find products
  ├─ Cora MCP: purchase_vcc for $8.99              → get virtual Visa card
  └─ POST /api/checkout                            → pay with the card
       { productId, size, card: { number, expiry, cvv, name } }
```

## API Endpoints

| Method | Endpoint               | Description                            |
| ------ | ---------------------- | -------------------------------------- |
| GET    | `/api/products`        | List/search products                   |
| GET    | `/api/products/:id`    | Get product details                    |
| POST   | `/api/checkout`        | Submit order with Visa card            |

### Search Parameters

`GET /api/products?q=red&category=hoodies&maxPrice=10`

- `q` — search query (matches name, description, color)
- `category` — filter: `hoodies`, `tees`, `caps`, `bags`
- `maxPrice` — maximum price filter

### Checkout Body

```json
{
  "productId": "red-hoodie-classic",
  "size": "M",
  "card": {
    "number": "4111111111111111",
    "expiry": "12/26",
    "cvv": "123",
    "name": "CORA AGENT"
  }
}
```

## Development

```bash
cd demo-shop
npm install
npm run dev    # → http://localhost:3300
```

## Deploy to Vercel

```bash
npx vercel
```

Or push to GitHub and connect in Vercel dashboard.

## Products

| ID                       | Name                    | Price  | Category |
| ------------------------ | ----------------------- | ------ | -------- |
| red-hoodie-classic       | Classic Red Hoodie      | \$8.99  | Hoodies  |
| navy-hoodie-zip          | Navy Zip-Up Hoodie      | \$12.50 | Hoodies  |
| black-hoodie-oversized   | Oversized Black Hoodie  | \$14.99 | Hoodies  |
| white-tee-essential      | Essential White Tee     | \$5.99  | Tees     |
| green-tee-graphic        | Forest Green Graphic Tee| \$7.50  | Tees     |
| red-cap-snapback         | Red Snapback Cap        | \$4.99  | Caps     |
| black-tote-canvas        | Black Canvas Tote Bag   | \$6.99  | Bags     |
| burgundy-hoodie-premium  | Premium Burgundy Hoodie | \$9.99  | Hoodies  |

