
# Database Structure – Stone Aggregates Business

## 1. Database Name
stone_aggregates_db

## 2. Collections

### 1. Customers
Stores customer information such as customer ID, name, customer type, city, phone number and registration date.

### 2. Products
Stores stone aggregate product details, grades, prices per tonne, units and active status.

### 3. Orders
Stores customer orders, product details, quantities, prices, total amounts, payment status and order status.

### 4. Deliveries
Stores delivery information such as delivery ID, order ID, vehicle number, driver name, dispatched quantity, delivery date and delivery status.

### 5. Rejected Orders
Stores orders that contain invalid customer references. These records are preserved for review.

### 6. Rejected Deliveries
Stores deliveries linked to invalid or rejected orders. These records are preserved for review.

## 3. Database Relationships

- Customers to Orders: Connected through customerId.
- Orders to Deliveries: Connected through orderId.
- Orders to Products: Product information is stored inside the items array.

## 4. Relationship Diagram

Customers (1) ---- (Many) Orders

Orders (1) ---- (Many) Deliveries

Orders ---- Products (Product details stored in items array)

## 5. Data Integrity

- Customer IDs should be unique.
- Product IDs should be unique.
- Order IDs should be unique.
- Delivery IDs should be unique.
- Every active order should refer to a valid customer.
- Every active delivery should refer to a valid order.

## 6. Conclusion

The database structure helps manage customers, products, orders and deliveries. Separate rejected collections preserve invalid records and help maintain data integrity.


