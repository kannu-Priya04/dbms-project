
// STONE AGGREGATES BUSINESS
// Product Collection Queries

// 1. Display all products
db.products.find();

// 2. Display first 5 products
db.products.find().limit(5);

// 3. Count total products
db.products.countDocuments();

// 4. Display products in ascending order
// (using MongoDB document ID)
db.products.find().sort({ _id: 1 });

// 5. Display products in descending order
db.products.find().sort({ _id: -1 });

// 6. Check whether products exist
db.products.findOne();
