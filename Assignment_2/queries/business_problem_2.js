
// Business Problem 2: Customer Behaviour and Membership Growth
// Analysis: Customer segment contribution by season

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
