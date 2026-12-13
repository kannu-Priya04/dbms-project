# Data Cleaning and Validation Log

## 1. Dataset Information
- Dataset: Bike Sharing Dataset
- Source: UCI Machine Learning Repository
- Collection: daily_rentals
- Database: bike_sharing_db
- Original records: 731

## 2. Data Import
The daily bike-sharing CSV file was imported into MongoDB Compass.

Import status: Successful  
Documents imported: 731

## 3. Validation Results

| Validation | Result |
|---|---:|
| Total records | 731 |
| First date | 2011-01-01 |
| Last date | 2012-12-31 |
| Unique dates | 731 |
| Duplicate date groups | 0 |
| Extra duplicate records | 0 |
| Rental calculation mismatches | 0 |

## 4. Rental Reconciliation

Casual rentals: 620,017

Registered rentals: 2,672,662

Total rentals: 3,292,679

Verification:

620,017 + 2,672,662 = 3,292,679

The customer segment totals match the overall rental count.

## 5. Missing Field Validation

A MongoDB query using `$exists: false` was executed to check all 16 required fields.

**Result: 0 documents with missing required fields.**

All 731 documents contain the required fields.

## 6. Pending Validation

- Check numeric field ranges and data types.
- Complete final data quality assessment.
## 7. Numeric Range Validation

A MongoDB query was executed to identify values outside the expected logical ranges.

Fields checked:
- Season: 1–4
- Year: 0–1
- Month: 1–12
- Holiday: 0–1
- Weekday: 0–6
- Working day: 0–1
- Weather situation: 1–4
- Temperature, feeling temperature, humidity and windspeed: 0–1
- Casual, registered and total rentals: non-negative values

**Result: 0 invalid records out of 731.**

All checked numeric values fall within the specified ranges.

## 8. Pending Validation

- Verify MongoDB field data types.
- Complete final data quality assessment.
