
# Database Structure – Stone Aggregates Business

## 1. Database Name

stone_aggregates_db

## 2. Database Management System

MongoDB (NoSQL Database)

## 3. Collections

The database contains four collections:

### Customers
Stores customer information.

### Products
Stores stone aggregate product details.

### Orders
Stores customer orders and order information.

### Deliveries
Stores delivery details and order delivery status.

## 4. Database Relationships

- One customer can place multiple orders.
- One order can contain product details.
- Each delivery is linked to an order.
- Products are used to fulfil customer orders.

## 5. Database Purpose

The database helps manage customers, products, orders and deliveries efficiently.

## 6. Tools Used

- MongoDB Atlas
- MongoDB Compass
- MongoDB Shell
