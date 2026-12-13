// BUSINESS PROBLEM 2: CUSTOMER BEHAVIOUR AND MEMBERSHIP GROWTH
// Dataset: Bike Sharing Daily Rentals

// Query 1: Customer Segment Analysis by Season
db.daily_rentals.aggregate([
  {
    $group: {
      _id: "$season",
      casual_rentals: { $sum: "$casual" },
      registered_rentals: { $sum: "$registered" },
      total_rentals: { $sum: "$cnt" }
    }
  },
  { $sort: { _id: 1 } }
]);

// Query 2: Customer Segment Analysis by Weather
db.daily_rentals.aggregate([
  {
    $group: {
      _id: "$weathersit",
      casual_rentals: { $sum: "$casual" },
      registered_rentals: { $sum: "$registered" },
      total_rentals: { $sum: "$cnt" },
      number_of_days: { $sum: 1 }
    }
  },
  { $sort: { _id: 1 } }
]);

// Query 3: Customer Segment Analysis on Working and Non-working Days
db.daily_rentals.aggregate([
  {
    $group: {
      _id: "$workingday",
      casual_rentals: { $sum: "$casual" },
      registered_rentals: { $sum: "$registered" },
      total_rentals: { $sum: "$cnt" },
      number_of_days: { $sum: 1 },
      average_casual_rentals: { $avg: "$casual" },
      average_registered_rentals: { $avg: "$registered" }
    }
  },
  { $sort: { _id: 1 } }
]);

// Query 4: Monthly Customer Segment Analysis
db.daily_rentals.aggregate([
  {
    $group: {
      _id: "$mnth",
      casual_rentals: { $sum: "$casual" },
      registered_rentals: { $sum: "$registered" },
      total_rentals: { $sum: "$cnt" }
    }
  },
  { $sort: { casual_rentals: -1 } }
]);

// Query 5: Overall Customer Segment Contribution
db.daily_rentals.aggregate([
  {
    $group: {
      _id: null,
      total_casual_rentals: { $sum: "$casual" },
      total_registered_rentals: { $sum: "$registered" },
      total_rentals: { $sum: "$cnt" }
    }
  },
  {
    $project: {
      _id: 0,
      total_casual_rentals: 1,
      total_registered_rentals: 1,
      total_rentals: 1,
      casual_percentage: {
        $multiply: [
          { $divide: ["$total_casual_rentals", "$total_rentals"] },
          100
        ]
      },
      registered_percentage: {
        $multiply: [
          { $divide: ["$total_registered_rentals", "$total_rentals"] },
          100
        ]
      }
    }
  }
]);
