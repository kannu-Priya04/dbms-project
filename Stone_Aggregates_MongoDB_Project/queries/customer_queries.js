
// STONE AGGREGATES BUSINESS
// Customer Collection Queries

// 1. Display all customers
db.customers.find();

// 2. Display customers in a particular city
db.customers.find({ city: "Rohtak" });

// 3. Find contractor customers
db.customers.find({ customerType: "Contractor" });

// 4. Display only customer name and city
db.customers.find(
    {},
    { customerName: 1, city: 1, _id: 0 }
);

// 5. Sort customers by creation date
db.customers.find().sort({ createdDate: 1 });

// 6. Count total customers
db.customers.countDocuments();
