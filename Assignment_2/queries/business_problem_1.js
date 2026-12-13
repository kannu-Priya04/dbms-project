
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

// BUSINESS PROBLEM 1: BIKE DEMAND AND FLEET MANAGEMENT

// Query 1: Overall Bike Rental Performance
db.daily_rentals.aggregate([
  {
    $group: {
      _id: null,
      total_rentals: { $sum: "$cnt" },
      average_daily_rentals: { $avg: "$cnt" },
      highest_daily_rentals: { $max: "$cnt" },
      lowest_daily_rentals: { $min: "$cnt" }
    }
  }
]);

// Query 2: Monthly Bike Rental Performance
db.daily_rentals.aggregate([
  {
    $group: {
      _id: "$mnth",
      total_rentals: { $sum: "$cnt" },
      average_rentals: { $avg: "$cnt" }
    }
  },
  { $sort: { total_rentals: -1 } }
]);

// Query 3: Seasonal Bike Rental Demand
db.daily_rentals.aggregate([
  {
    $group: {
      _id: "$season",
      total_rentals: { $sum: "$cnt" },
      average_daily_rentals: { $avg: "$cnt" },
      total_days: { $sum: 1 }
    }
  },
  { $sort: { total_rentals: -1 } }
]);

// Query 4: Bike Rentals by Weather Condition
db.daily_rentals.aggregate([
  {
    $group: {
      _id: "$weathersit",
      total_rentals: { $sum: "$cnt" },
      average_daily_rentals: { $avg: "$cnt" },
      number_of_days: { $sum: 1 }
    }
  },
  { $sort: { average_daily_rentals: -1 } }
]);

// Query 5: Bike Rentals on Working and Non-working Days
db.daily_rentals.aggregate([
  {
    $group: {
      _id: "$workingday",
      total_rentals: { $sum: "$cnt" },
      average_daily_rentals: { $avg: "$cnt" },
      number_of_days: { $sum: 1 }
    }
  },
  { $sort: { _id: 1 } }
]);

// Query 6: Top 5 Days with Highest Bike Rentals
db.daily_rentals.find(
  {},
  {
    _id: 0,
    dteday: 1,
    cnt: 1,
    casual: 1,
    registered: 1,
    season: 1,
    weathersit: 1
  }
).sort({ cnt: -1 }).limit(5);

// Query 7: Top 5 Days with Lowest Bike Rentals
db.daily_rentals.find(
  {},
  {
    _id: 0,
    dteday: 1,
    cnt: 1,
    casual: 1,
    registered: 1,
    season: 1,
    weathersit: 1
  }
).sort({ cnt: 1 }).limit(5);
