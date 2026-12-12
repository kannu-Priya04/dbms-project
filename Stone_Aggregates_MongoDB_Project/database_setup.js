
// STONE AGGREGATES BUSINESS
// Database Setup

// Select the project database
use("stone_aggregates_db");

// Create indexes for faster searching
db.customers.createIndex({ customerId: 1 });
db.products.createIndex({ productId: 1 });
db.orders.createIndex({ orderId: 1 });
db.orders.createIndex({ customerId: 1 });
db.orders.createIndex({ orderDate: 1 });
db.deliveries.createIndex({ orderId: 1 });
db.deliveries.createIndex({ deliveryStatus: 1 });

// Display all collections
show collections;
