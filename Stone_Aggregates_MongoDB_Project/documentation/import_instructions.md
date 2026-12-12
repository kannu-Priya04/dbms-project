
# MongoDB Data Import Instructions

## Database Name
stone_aggregates_db

## Tool Required
MongoDB Compass

## Step 1: Open MongoDB Compass
Connect to your MongoDB server.

## Step 2: Create or Select Database
Create or select the database:
stone_aggregates_db

## Step 3: Import JSON Files
Open the database and import each JSON file into its matching collection.

| JSON File | Collection Name |
|---|---|
| customers.json | customers |
| products.json | products |
| orders.json | orders |
| deliveries.json | deliveries |

For each collection:
1. Open the collection in MongoDB Compass.
2. Click Add Data.
3. Select Import JSON or CSV.
4. Choose the matching JSON file from the raw_data folder.
5. Select JSON as the file format.
6. Click Import.

## Step 4: Verify the Data
Open each collection and check that the documents have been imported.

## Step 5: Run MongoDB Queries
Open MongoDB Shell in Compass.

Select the database:

use("stone_aggregates_db")

Run the JavaScript query files available in the queries folder.

## Note
Import the files into an empty database to avoid duplicate records. The rejected_deliveries collection is used for records identified as invalid during data cleaning.
