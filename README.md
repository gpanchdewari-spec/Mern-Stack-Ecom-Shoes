# MERN E-Commerce Website

## Features
- React + Vite frontend
- Node.js + Express backend
- MongoDB + Mongoose
- JWT authentication
- Product listing/search/filter
- Product details
- Cart
- Checkout and orders
- Admin product management
- Admin order management
- Image URL support
- Responsive custom CSS

## Run

### Backend
```bash
cd backend
npm install
copy .env.example .env
npm run dev
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

Set your MongoDB URI and JWT secret inside `backend/.env`.

Default admin:
Create a normal account, then manually change `isAdmin` to `true` in MongoDB.
