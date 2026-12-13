
# ASSIGNMENT -1
Stone Aggregates Business - MongoDB DBMS Project 

## 1. Project Overview
This project is based on a Stone Aggregates business that supplies construction materials such as stone aggregates, crusher run and granular sub-base.

The project uses MongoDB to store, manage, clean and analyse business data.

## 2. Database Information
- Database Name: stone_aggregates_db
- Database: MongoDB
- Interface: MongoDB Compass and MongoDB Shell

## 3. Collections
The database contains the following collections:

1. customers - Stores customer details.
2. products - Stores product names, grades and prices.
3. orders - Stores customer orders and purchase details.
4. deliveries - Stores delivery and transportation details.
5. rejected_deliveries - Stores invalid delivery records for review.

## 4. Project Folder Structure
- raw_data - Original JSON data files.
- cleaned_data - Cleaned data files.
- documentation - Data dictionary, cleaning log and database structure.
- queries - MongoDB query scripts.
- query_results - Query output files.
- screenshots - Screenshots of MongoDB operations.

## 5. Database Relationships
- Customers and Orders: Connected through customerId.
- Orders and Deliveries: Connected through orderId.
- Orders and Products: Product details are stored inside the items array.

## 6. MongoDB Operations
The project includes:
- Database and collection setup.
- Data filtering and searching.
- Projection and sorting.
- Counting documents.
- Aggregation queries.
- Joining collections using $lookup.
- Data cleaning and validation.

## 7. Tools Used
- MongoDB Compass
- MongoDB Shell
- GitHub

## 8. Project Objective
The main objective is to understand how MongoDB can be used to manage business data and generate useful insights about customers, products, orders and deliveries.
