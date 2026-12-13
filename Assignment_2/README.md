# Bike Sharing Data Analysis – MongoDB Project

## 1. Project Overview
This project analyzes the UCI Bike Sharing daily dataset using MongoDB. The objective is to understand bike rental demand and customer behavior and provide useful business recommendations.

## 2. Dataset Details
- Dataset: Bike Sharing Dataset (`day.csv`)
- Source: UCI Machine Learning Repository
- Total records: 731 daily records
- Database: `bike_sharing_db`
- Collection: `daily_rentals`

## 3. Business Problems

### Business Problem 1: Bike Demand and Fleet Management
Analyze rental demand across months, seasons, weather conditions, and working days to support better bike availability and fleet planning.

### Business Problem 2: Customer Behavior and Membership Growth
Compare casual and registered customers to understand their rental patterns and identify opportunities to encourage casual customers to become regular users.

## 4. Data Cleaning and Validation
The dataset was checked for:
- Missing values
- Incorrect data types
- Duplicate dates
- Invalid numeric values
- Consistency between casual, registered, and total rentals

Validation confirmed 731 records and 731 unique dates, with no missing fields, type mismatches, duplicate dates, or invalid numeric records.

## 5. MongoDB Analysis
MongoDB aggregation and find queries were used to analyze:
- Overall bike rentals
- Monthly and seasonal demand
- Weather-wise demand
- Working and non-working day demand
- Highest and lowest rental days
- Casual and registered customer segments

The query files and their output screenshots are included in this project.

## 6. Key Findings
- Total rentals: 3,292,679
- Average daily rentals: approximately 4,504
- Fall recorded the highest seasonal rentals: 1,061,129.
- August recorded the highest monthly rentals: 351,194.
- Clear weather recorded the highest total rentals.
- Registered customers contributed approximately 81.17% of rentals.
- Casual customers contributed approximately 18.83% of rentals.

## 7. Business Recommendations
1. Increase bike availability during high-demand months and seasons.
2. Plan fleet allocation according to weather and seasonal demand.
3. Monitor low-demand periods to improve utilization.
4. Introduce membership offers to encourage casual customers to become registered users.
5. Maintain service availability for registered customers, who contribute the majority of rentals.

## 8. Dashboard
A MongoDB Charts dashboard was created with five visualizations:
1. Monthly Bike Rental Performance
2. Seasonal Bike Rental Performance
3. Customer Segment Analysis by Season
4. Weather-wise Bike Rental Performance
5. Bike Rentals: Working vs. Non-working Days

## 9. Project Limitations
The dataset contains daily aggregated information. It does not contain individual customer IDs or transaction-level histories. Therefore, individual customer conversion and retention cannot be measured directly.

## 10. Project Folder Contents
- `dataset/` – Original and cleaned datasets
- `documentation/` – Business problems, validation log, results, and dashboard analysis
- `queries/` – MongoDB query files
- `query_outputs/` – MongoDB Shell output screenshots
- `dashboard_screenshot.png` – Dashboard evidence

## 11. Conclusion
This project demonstrates how MongoDB can be used to clean, validate, analyze, and visualize bike-sharing data. The findings provide useful insights into rental demand and customer segments that can support operational planning and membership growth.
