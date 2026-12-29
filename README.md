# Billing System - MERN Stack (Master Admin + Retailers)

Complete intermediate-level project, not a demo. Data is stored in MongoDB, passwords are hashed with bcrypt, login uses JWT, and every retailer can access only their own data.

## Master Admin Login
- Admin ID (Email): admin@billingsystem.com
- Password: Admin@12345

## How to Run
1. Create a free MongoDB Atlas cluster and copy the connection string.
2. Create backend/.env from backend/.env.example and paste your MongoDB URI.
3. Terminal 1: cd backend && npm install && npm run seed && npm run dev
4. Terminal 2: cd frontend && npm install && npm run dev
5. Open http://localhost:5173 and log in as Master Admin.
6. Create a retailer, log out, then log in with that retailer email and password.

## Features
Master Admin: create, block/unblock, renew plan, search retailers, view sales and invoices.
Retailer: dashboard, products, low-stock alert, customers, invoice with discount and GST, print/PDF, previous invoices.
