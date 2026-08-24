# SPORTIVO — Sports Accessories E-Commerce

A polished, responsive multi-sport e-commerce portfolio project built with vanilla HTML/CSS/JavaScript and a Node.js + Express + MongoDB backend.

## Features

- Premium responsive UI
- Hero image carousel
- Smooth scrolling and reveal animations
- Multi-sport category browsing
- Product search, filtering and sorting
- Product detail pages
- Shopping cart with localStorage
- Wishlist with localStorage
- Quantity controls
- Simulated checkout and order ID
- Express REST API
- Mongoose models for products, orders, users and contacts
- Responsive mobile navigation
- Accessible semantic HTML

## Tech Stack

**Frontend:** HTML5, CSS3, Vanilla JavaScript  
**Backend:** Node.js, Express.js  
**Database:** MongoDB, Mongoose

## Project Structure

```text
SPORTIVO/
├── frontend/
│   ├── index.html
│   ├── shop.html
│   ├── product.html
│   ├── cart.html
│   ├── css/
│   ├── js/
│   └── assets/
├── backend/
│   ├── server.js
│   ├── config/
│   ├── controllers/
│   ├── models/
│   └── routes/
├── .env.example
├── .gitignore
└── README.md
```

## Run the backend

```bash
cd backend
npm install
```

Copy `.env.example` to `.env` and set your MongoDB URI.

```bash
npm run dev
```

API runs on `http://localhost:5000`.

## Run the frontend

The frontend is static. Open `frontend/index.html` with VS Code Live Server, or serve the folder with any static web server.

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | API health |
| GET | `/api/products` | Product list |
| GET | `/api/products/:id` | Product details |
| POST | `/api/orders` | Create order |
| GET | `/api/orders/:id` | Get order |
| POST | `/api/contact` | Submit contact |

## MongoDB

Create a database named `sportivo` or use the database name in your `MONGO_URI`. Product seed data is currently supplied to the frontend for a zero-setup demo experience; the backend models are ready for MongoDB integration.

## Future Improvements

- User authentication
- Admin dashboard
- Real product image storage
- Product reviews
- Persistent wishlist/cart per user
- Payment gateway integration
- Cloud deployment

## Learning Outcomes

This project demonstrates:

- Responsive frontend development
- DOM manipulation
- LocalStorage
- REST API structure
- Express routing
- Mongoose schemas
- Basic full-stack architecture
- Git/GitHub project organization

## Author

**Student Portfolio Project — SPORTIVO**
