
// STONE AGGREGATES BUSINESS
// Delivery Collection Queries

// 1. Display all deliveries
db.deliveries.find();

// 2. Find delivered orders
db.deliveries.find({ deliveryStatus: "Delivered" });

// 3. Find delayed deliveries
db.deliveries.find({ deliveryStatus: "Delayed" });

// 4. Find deliveries in transit
db.deliveries.find({ deliveryStatus: "In Transit" });

// 5. Sort deliveries by date
db.deliveries.find().sort({ deliveryDate: -1 });

// 6. Display vehicle and driver details
db.deliveries.find(
    {},
    { vehicleNumber: 1, driverName: 1, _id: 0 }
);

// 7. Count total deliveries
db.deliveries.countDocuments();

// 8. Find deliveries with quantity above 30 tonnes
db.deliveries.find({
    quantityDispatchedTonnes: { $gt: 30 }
});
