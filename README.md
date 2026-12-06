# Package Tracking System – Frontend (Phase 1)

Amr Halaby – 20196037
React (Vite) app. It calls the backend at http://localhost:5000 (through the Vite proxy).

## Run
Start the backend first, then:
```
npm install
npm run dev
```
Open http://localhost:3000

## Pages
| # | Page | URL | Role |
|---|---|---|---|
| 1 | Register | `/register` | – |
| 2 | Login | `/login` | – |
| 3 | Create order | `/orders/new` | user |
| 5 | My orders | `/orders` | user |
| 6 | Order details (+ cancel if pending) | `/orders/:id` | user |
| 7, 8 | Assigned orders: accept/decline, update status | `/courier` | courier |
| 9 | Manage orders: update status, delete | `/admin/orders` | admin |
| 10 | Courier assignments: assign / reassign | `/admin/assignments` | admin |

## Smoke test
1. Register a customer (try a wrong phone number first to see the validation message), then log in.
2. Create two orders, open My Orders, then open the details of one order.
3. Log in as admin@tracker.com → Courier Assignments → assign the first order to Courier One.
4. Log in as courier1@tracker.com → Accept → Mark Picked Up → Mark In Transit → Mark Delivered.
5. Log in as the customer → the order details show the courier and the status history → cancel the second (pending) order.
6. Log in as admin → Manage Orders → change a status, then delete an order.
