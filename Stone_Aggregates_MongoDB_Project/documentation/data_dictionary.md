
# Data Dictionary – Stone Aggregates Business

## 1. Customers Collection

| Field Name | Data Type | Description |
|---|---|---|
| _id | ObjectId | Unique MongoDB document identifier |
| customerId | String | Unique customer identification number |
| customerName | String | Name of the customer |
| customerType | String | Type of customer |
| city | String | Customer's city |
| phone | String | Customer contact number |
| createdDate | String | Customer registration date |

## 2. Products Collection

| Field Name | Data Type | Description |
|---|---|---|
| _id | ObjectId | Unique MongoDB document identifier |
| productId | String | Unique product identification number |
| productName | String | Name of the aggregate product |
| grade | String | Product grade or category |
| pricePerTonne | Number | Price per tonne |
| unit | String | Unit used for pricing |
| isActive | Boolean | Indicates whether the product is active |

## 3. Orders Collection

| Field Name | Data Type | Description |
|---|---|---|
| _id | ObjectId | Unique MongoDB document identifier |
| orderId | String | Unique order identification number |
| customerId | String | ID of the customer placing the order |
| orderDate | String | Date of the order |
| items | Array | List of products included in the order |
| items.productId | String | Product identification number |
| items.productName | String | Product name |
| items.quantityTonnes | Number | Quantity ordered in tonnes |
| items.unitPrice | Number | Price per tonne |
| items.lineTotal | Number | Total price for the product line |
| totalAmount | Number | Total order amount |
| paymentStatus | String | Payment status |
| orderStatus | String | Current order status |

## 4. Deliveries Collection

| Field Name | Data Type | Description |
|---|---|---|
| _id | ObjectId | Unique MongoDB document identifier |
| deliveryId | String | Unique delivery identification number |
| orderId | String | Related order identification number |
| vehicleNumber | String | Vehicle registration number |
| driverName | String | Name of the delivery driver |
| quantityDispatchedTonnes | Number | Quantity dispatched in tonnes |
| deliveryDate | String | Date of delivery |
| deliveryStatus | String | Current delivery status |

## 5. Rejected Orders Collection

| Field Name | Data Type | Description |
|---|---|---|
| _id | ObjectId | Original MongoDB document identifier |
| orderId | String | Rejected order identification number |
| customerId | String | Invalid customer reference |
| rejectionReason | String | Reason for rejection |
| recordStatus | String | Rejection status |

The collection also retains the original order fields, including items, totalAmount, paymentStatus and orderStatus.

## 6. Rejected Deliveries Collection

| Field Name | Data Type | Description |
|---|---|---|
| _id | ObjectId | Original MongoDB document identifier |
| deliveryId | String | Rejected delivery identification number |
| orderId | String | Related invalid or rejected order |
| rejectionReason | String | Reason for rejection |
| recordStatus | String | Rejection status |

The collection also retains the original delivery fields, including vehicleNumber, driverName, quantityDispatchedTonnes, deliveryDate and deliveryStatus.

## 7. Conclusion

This data dictionary explains the main fields, data types and purposes of the database collections. It helps users understand the database structure and maintain consistent data.

