# MongoDB Charts Dashboard Analysis

## Dashboard Title
Bike Sharing Analysis Dashboard

## Objective
The dashboard provides a visual analysis of bike rental demand and customer behavior using the Bike Sharing Dataset. It helps understand rental patterns across months, seasons, weather conditions, and customer segments.

## Charts Included

### 1. Monthly Bike Rental Performance
- Field: `mnth`
- Measure: Sum of `cnt`
- Purpose: Compare total rentals across 12 months.
- Finding: August recorded the highest monthly rentals, with 351,194 rentals.

### 2. Seasonal Bike Rental Performance
- Field: `season`
- Measure: Sum of `cnt`
- Purpose: Compare bike demand across four seasons.
- Finding: Fall recorded the highest rentals at 1,061,129, while Spring recorded the lowest at 471,348.

### 3. Customer Segment Analysis by Season
- Fields: `season`, `casual`, `registered`
- Measures: Sum of casual and registered rentals.
- Purpose: Compare customer segments across seasons.
- Finding: Registered rentals were higher than casual rentals in every season.

### 4. Weather-wise Bike Rental Performance
- Field: `weathersit`
- Measure: Sum of `cnt`
- Purpose: Understand how rental totals differ across weather conditions.
- Finding: Clear weather recorded the highest total rentals at 2,257,952.

### 5. Working vs. Non-working Day Performance
- Field: `workingday`
- Measure: Sum of `cnt`
- Purpose: Compare total rentals on working and non-working days.
- Finding: Working days recorded 2,292,410 rentals, compared with 1,000,269 on non-working days.

## Business Recommendations

1. Plan bicycle availability according to monthly and seasonal demand.
2. Prepare sufficient resources during high-demand seasons.
3. Maintain good service for registered customers.
4. Consider promotional campaigns to attract casual customers.
5. Use weather conditions and working-day patterns to support operational planning.

## Dashboard Limitations

- The analysis uses daily aggregated data.
- Individual customer-level behavior cannot be identified.
- The dataset covers 2011–2012 and may not reflect current demand.
- The charts show patterns and associations, not proof of causation.

## Conclusion

The MongoDB Charts dashboard presents important rental and customer behavior patterns in a visual format. It supports business decisions related to fleet planning, customer engagement, and demand management.
