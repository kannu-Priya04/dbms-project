# Assignment 2: Business Problems

## Project Title
**Bike Sharing Business Analysis Using MongoDB**

Dataset: Bike Sharing Dataset (`day.csv`)

Period: 2011–2012

Database: MongoDB

Total Records: 731 daily observations

---

## Business Problem 1: Bike Demand and Fleet Management

### Stakeholder
Operations Manager of the bike-sharing company.

### Business Problem
The company needs to understand how bike rental demand changes across different months, seasons, weather conditions and working days.

### Business Decision
How should the company plan bicycle availability and fleet allocation according to changing demand?

### Population
All 731 daily observations from 2011–2012.

### Key Metrics
- Total bike rentals
- Average daily rentals
- Monthly rental demand
- Seasonal rental demand
- Weather-wise rental demand
- Working day versus non-working day demand
- Highest and lowest rental days

### Relevant Dataset Fields
`dteday`, `season`, `mnth`, `holiday`, `weekday`, `workingday`, `weathersit`, `temp`, `cnt`.

### Expected Business Value
Better fleet allocation, improved bicycle availability and more effective maintenance planning.

---

## Business Problem 2: Customer Behaviour and Membership Growth

### Stakeholder
Marketing Manager of the bike-sharing company.

### Business Problem
The company wants to understand the differences between casual and registered customers and identify opportunities to increase registered memberships.

### Business Decision
How can the company attract more casual customers and strengthen registered customer retention?

### Population
All 731 daily observations from 2011–2012.

### Key Metrics
- Casual customer rentals
- Registered customer rentals
- Customer segment contribution percentage
- Seasonal customer behaviour
- Weather-wise customer behaviour
- Working day versus non-working day customer behaviour
- Monthly customer segment performance

### Relevant Dataset Fields
`dteday`, `season`, `mnth`, `workingday`, `weathersit`, `casual`, `registered`, `cnt`.

### Expected Business Value
Improved membership conversion, stronger customer retention and more effective marketing campaigns.

---

## Project Scope

Both business problems will be investigated using MongoDB queries, grouping, filtering and multi-stage aggregation pipelines.

The analysis will include actual query outputs, business interpretations, recommendations and limitations.

A dashboard will present the important findings visually.

**Note:** The project uses daily aggregate records. It does not contain individual customer-level transaction histories.
