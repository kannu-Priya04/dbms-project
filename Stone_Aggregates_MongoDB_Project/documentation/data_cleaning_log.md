
# Data Cleaning Log – Stone Aggregates Business

## 1. Overview

This document records the data cleaning and validation activities performed on the Stone Aggregates Business database.

## 2. Data Sources

Data is stored in four MongoDB collections:

- Customers
- Products
- Orders
- Deliveries

## 3. Data Cleaning Activities

| Activity | Purpose |
|---|---|
| Check missing values | Identify incomplete records |
| Remove duplicates | Avoid repeated records |
| Check data types | Maintain correct data formats |
| Validate IDs | Maintain unique identification |
| Check date formats | Maintain consistency |

## 4. Data Validation

- Customer IDs should be unique.
- Product details should be complete.
- Order records should contain valid customer references.
- Delivery records should contain valid order references.

## 5. Conclusion

Data cleaning and validation help maintain accurate, consistent and reliable business information.
