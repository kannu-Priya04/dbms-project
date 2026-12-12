
// STONE AGGREGATES BUSINESS
// Order Collection Queries

// 1. Display all orders
db.orders.find();

// 2. Find orders with Pending payment
db.orders.find({ paymentStatus: "Pending" });

// 3. Find orders with Paid payment
db.orders.find({ paymentStatus: "Paid" });

// 4. Find completed orders
db.orders.find({ orderStatus: "Completed" });

// 5. Display orders in descending date order
db.orders.find().sort({ orderDate: -1 });

// 6. Display order ID and total amount
db.orders.find(
    {},
    { orderId: 1, totalAmount: 1, _id: 0 }
);

// 7. Count total orders
db.orders.countDocuments();

// 8. Find orders above ₹50,000
db.orders.find({ totalAmount: { $gt: 50000 } });
