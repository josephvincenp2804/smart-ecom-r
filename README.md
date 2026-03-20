# Smart E-Commerce

Full-stack e-commerce checkout system — microservices backend + React frontend.

## Screenshots

### 🛍 Product Listing
![Product Listing](frontend/public/screenshots/products.png)

### 🛒 Cart
![Cart](frontend/public/screenshots/cart.png)

### 📦 Checkout — Delivery Address
![Checkout Address](frontend/public/screenshots/checkout-address.png)

### 💳 Checkout — Payment
![Checkout Payment](frontend/public/screenshots/checkout-payment.png)

### 📋 Checkout — Review Order
![Checkout Review](frontend/public/screenshots/checkout-review.png)

### ✅ Order Success
![Order Success](frontend/public/screenshots/order-success.png)

---

## Project Structure

```
smart-ecom/
├── frontend/          → React checkout UI
├── backend/
│   ├── cart-service/       Node.js  · port 3001
│   ├── payment-service/    Python   · port 3002
│   ├── inventory-service/  Java     · port 8080
│   ├── discount-function/  Serverless (Node.js)
│   └── grpc-cart/          gRPC cart server
└── deploy/
    ├── docker-compose.yml
    ├── k8s-cart.yaml
    └── nginx.conf
```

---

## Quick Start

### Frontend
```bash
cd frontend
npm install
npm start
# → http://localhost:3000
```

### Backend (Docker)
```bash
cd deploy
docker-compose up
```

### Backend (individual services)

**Cart Service**
```bash
cd backend/cart-service
npm install
node index.js
```

**Payment Service**
```bash
cd backend/payment-service
pip install flask
python app.py
```

**Inventory Service**
```bash
cd backend/inventory-service
mvn spring-boot:run
```

**Discount Function**
```bash
cd backend/discount-function
npm install -g serverless
serverless deploy
```

---

## Pages

| Page | Route |
|------|-------|
| 🛍 Product Listing | `/` |
| 🛒 Cart | `/cart` |
| 💳 Checkout | `/checkout` |
| ✅ Order Success | `/order-success` |

## API Endpoints

| Service    | Method | Endpoint   | Description        |
|------------|--------|------------|--------------------|
| Cart       | POST   | /add       | Add item to cart   |
| Cart       | GET    | /view      | View cart          |
| Cart       | DELETE | /clear     | Clear cart         |
| Payment    | POST   | /pay       | Process payment    |
| Inventory  | GET    | /stock/:id | Check stock        |
| Discount   | POST   | /apply     | Apply coupon code  |

## Coupon Codes
- `NEWYEAR` → 20% off
- `SAVE10`  → 10% off
