
// Business Problem 1: Bike Demand and Fleet Management
// Analysis: Total rentals by season

db.daily_rentals.aggregate([
  {
    $group: {
      _id: "$season",
      casual_rentals: { $sum: "$casual" },
      registered_rentals: { $sum: "$registered" },
      total_rentals: { $sum: "$cnt" }
    }
  },
  {
    $sort: { _id: 1 }
  }
]);
