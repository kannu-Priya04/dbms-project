
# Data Cleaning and Validation Log

## 1. Project Overview
Database: stone_aggregates_db

Data cleaning was performed using MongoDB Shell and MongoDB Compass to improve data accuracy, consistency and reliability.

## 2. Products Collection

| Issue | Correction |
|---|---|
| AGGGSB had a negative price of -760 | Corrected price to 760 |
| AGGDUST grade contained extra whitespace | Removed extra whitespace |
| AGG063 price was stored as text "900" | Converted it to numeric value 900 |

## 3. Customers Collection

| Issue | Correction |
|---|---|
| CUST010 was assigned to two different customers | Changed Meera Bansal's ID to CUST031 |
| CUST016 had a missing city | Retained the blank value and documented it for review |

Both customer records were preserved.

## 4. Orders Collection

| Issue | Action |
|---|---|
| ORD021 referred to missing customer CUST999 | Archived in rejected_orders |
| ORD027 referred to missing customer CUST011 | Archived in rejected_orders |
| ORD047 referred to missing customer CUST011 | Archived in rejected_orders |

Three invalid orders were moved to the rejected_orders collection.

## 5. Deliveries Collection

| Issue | Action |
|---|---|
| DEL012 referred to missing order ORD999 | Archived in rejected_deliveries |
| DEL021 referred to rejected order ORD021 | Archived in rejected_deliveries |
| DEL027 referred to rejected order ORD027 | Archived in rejected_deliveries |
| DEL047 referred to rejected order ORD047 | Archived in rejected_deliveries |

Four invalid deliveries were archived.

## 6. Additional Date and Status Corrections

| Record | Field | Correction |
|---|---|---|
| ORD009 | orderDate | Standardized date format |
| CUST013 | createdDate | Standardized date format |
| DEL007 | deliveryStatus | Changed "in transit" to "In Transit" |

## 7. Validation Performed

The following checks were performed:
- Duplicate ID checks.
- Missing field checks.
- Negative and invalid price checks.
- Invalid order amount checks.
- Customer and order reference checks.
- Delivery quantity validation.
- Date and status consistency checks.

## 8. Conclusion

Data cleaning helped identify duplicate IDs, missing information, incorrect data types, invalid references and inconsistent formats.

Invalid orders and deliveries were preserved in separate rejected collections instead of being permanently deleted. Original JSON files were retained in raw_data, and cleaned collection exports were saved separately in cleaned_data.

