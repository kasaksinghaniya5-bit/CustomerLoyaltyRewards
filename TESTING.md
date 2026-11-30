# Testing Documentation

## 1. Testing Overview

The Customer Loyalty Rewards System was tested during development to verify that its features function correctly and that user operations are handled securely and consistently.

Testing was performed incrementally as individual modules were implemented.

The testing approach includes:

- Manual functional testing.
- Input validation testing.
- Authentication and authorization testing.
- Database consistency testing.
- Integration testing.
- Error-handling testing.

## 2. Testing Environment

| Component | Technology |
|---|---|
| Frontend | React.js |
| Backend | Node.js and Express.js |
| Database | MongoDB Community |
| API Testing | Postman and API requests |
| Browser Testing | Web browser |
| Version Control | Git and GitHub |

Separate test accounts were used for customers, administrators and staff. Test product codes and rewards were created through the application.

## 3. Functional Test Cases

### 3.1 Customer Registration and Authentication

| Test ID | Test Scenario | Expected Result |
|---|---|---|
| TC-01 | Register with valid information | Customer account created successfully |
| TC-02 | Register with an existing email | Registration rejected |
| TC-03 | Register with an existing username | Registration rejected |
| TC-04 | Submit an empty registration form | Validation errors displayed |
| TC-05 | Enter incorrect login credentials | Login rejected |
| TC-06 | Login using valid credentials | User redirected to the appropriate dashboard |
| TC-07 | Attempt to access a protected page without authentication | Access denied or redirected to login |

### 3.2 Product Code Management

| Test ID | Test Scenario | Expected Result |
|---|---|---|
| TC-08 | Administrator generates product codes | Unique codes generated successfully |
| TC-09 | Staff generates product codes | Unique codes generated successfully |
| TC-10 | Generate a batch of product codes | Requested number of codes generated within the allowed limit |
| TC-11 | Attempt to generate more than the allowed quantity | Request rejected |
| TC-12 | Administrator deactivates an unused code | Code becomes unavailable for claiming |
| TC-13 | Attempt to deactivate an already claimed code | Operation rejected |
| TC-14 | Customer attempts to claim a deactivated code | Claim rejected |

### 3.3 Customer Points and Code Claiming

| Test ID | Test Scenario | Expected Result |
|---|---|---|
| TC-15 | Claim a valid product code | Points credited successfully |
| TC-16 | Claim an already claimed code | Duplicate claim rejected |
| TC-17 | Enter an invalid product code | Claim rejected |
| TC-18 | Enter a deactivated product code | Claim rejected |
| TC-19 | Submit an empty product code | Validation error displayed |
| TC-20 | Successfully claim a product code | Customer points balance updated |
| TC-21 | Attempt to modify points through an unauthorized request | Backend rejects the operation |

### 3.4 Points Transaction History

| Test ID | Test Scenario | Expected Result |
|---|---|---|
| TC-22 | Successfully claim a product code | Earned transaction recorded |
| TC-23 | Redeem a reward | Redemption transaction recorded |
| TC-24 | Receive a refund after cancellation | Refund transaction recorded |
| TC-25 | View transaction history | Correct transaction details displayed |
| TC-26 | View updated points balance | Balance reflects completed transactions |

### 3.5 Reward Redemption and Collection

| Test ID | Test Scenario | Expected Result |
|---|---|---|
| TC-27 | Redeem a reward with sufficient points | Redemption created successfully |
| TC-28 | Redeem without sufficient points | Redemption rejected |
| TC-29 | Redeem an inactive reward | Redemption rejected |
| TC-30 | Redeem a reward with unavailable stock | Redemption rejected |
| TC-31 | Staff views pending redemptions | Pending redemptions displayed |
| TC-32 | Staff marks a valid redemption as collected | Collection status updated |
| TC-33 | Attempt to collect an already collected reward | Duplicate collection prevented |
| TC-34 | Cancel an eligible active redemption | Points refunded and stock restored |
| TC-35 | Allow an active redemption to expire | Expiry handled according to the redemption rules |
| TC-36 | Attempt to cancel a collected redemption | Cancellation rejected |

### 3.6 Role-Based Access Control

| Test ID | Test Scenario | Expected Result |
|---|---|---|
| TC-37 | Customer attempts to access an admin-only API | Access denied |
| TC-38 | Staff attempts to manage customer accounts | Access denied |
| TC-39 | Staff attempts to manage rewards | Access denied |
| TC-40 | Staff attempts to deactivate product codes | Access denied |
| TC-41 | Staff generates product codes | Operation succeeds |
| TC-42 | Staff marks a valid reward as collected | Operation succeeds |
| TC-43 | Administrator manages staff accounts | Operation succeeds |
| TC-44 | Unauthenticated user accesses a protected API | Access denied |

### 3.7 Notifications and Dashboard Features

| Test ID | Test Scenario | Expected Result |
|---|---|---|
| TC-45 | Successfully claim a product code | Customer receives an in-app notification |
| TC-46 | Successfully redeem a reward | Customer receives an in-app notification |
| TC-47 | Customer views notifications | Available notifications displayed |
| TC-48 | Customer marks a notification as read | Notification status updated |
| TC-49 | Customer views the leaderboard | Customer rankings displayed |
| TC-50 | Administrator views dashboard activity | Recent system activities displayed |

## 4. Security Testing

The following security checks were considered during development:

- Verify that passwords are stored as hashed values rather than plain text.
- Verify authentication for protected API routes.
- Verify role-based authorization for customer, administrator and staff accounts.
- Verify that customers cannot directly modify their points balance.
- Verify that product codes cannot be claimed more than once.
- Verify that staff cannot access restricted administrative operations.
- Verify that sensitive configuration values are stored in environment variables.

## 5. Database Consistency Testing

The following scenarios were considered to maintain database consistency:

1. Product code status and customer points must update correctly after a successful claim.
2. Points balance changes must have corresponding transaction records.
3. Reward redemption must update the customer's points and reward stock.
4. Cancellation must restore points and stock correctly.
5. Refunds must not be processed more than once.
6. A collected reward must not be treated as an eligible active redemption for cancellation.
7. Collection records must identify the staff member or administrator who confirmed collection.

## 6. Testing Results

Testing results are recorded based on the execution of individual test cases.

| Test ID | Result | Remarks |
|---|---|---|
| TC-01 to TC-50 | To be updated | Record actual results after executing each test case |

**Note:** Only tests that have actually been executed should be marked as Passed or Failed. Any unverified test cases should remain Pending.

## 7. Conclusion

Testing is an important part of the Customer Loyalty Rewards System development process. It helps verify the functionality of customer operations, product code management, reward redemption, staff activities and administrative controls.

Manual and integration testing help identify errors, validate user permissions and maintain consistency between the application and its database.

The testing documentation can be updated as additional test cases are executed and verified.