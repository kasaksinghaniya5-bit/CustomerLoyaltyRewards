# System Architecture

## 1. Architecture Overview

The Customer Loyalty Rewards System follows a three-tier architecture consisting of:

1. **Presentation Layer (Frontend)**
2. **Application Layer (Backend)**
3. **Data Layer (Database)**

The frontend communicates with the backend through REST APIs. The backend handles requests, validates business rules, manages authentication and authorization, and communicates with the database.

This architecture separates the user interface, application logic, and data storage, making the system easier to maintain and extend.

## 2.1. Technology Architecture

| Layer | Technology | Responsibility |
|---|---|---|
| Frontend | React.js | User interface and interaction |
| Build Tool | Vite | Frontend development and build |
| Styling | CSS | Layout and visual design |
| Backend | Node.js | Server-side execution |
| Framework | Express.js | API routes and request handling |
| Database | MongoDB Community | Persistent data storage |
| ODM | Mongoose | Database models and queries |
| Authentication | JWT | Authenticated access |
| Password Security | bcryptjs | Secure password hashing |
| HTTP Client | Axios | Frontend and backend communication |
| Version Control | Git and GitHub | Source code management |

## 2. System Architecture Diagram

The following diagram illustrates the overall architecture of the Customer Loyalty Rewards System and the communication between its major components.

```mermaid
flowchart TB
    subgraph Users["User Roles"]
        C["Customer"]
        A["Administrator"]
        S["Staff"]
    end

    subgraph Frontend["Presentation Layer - React.js"]
        UI["React Web Application"]
        CD["Customer Dashboard"]
        AD["Admin Dashboard"]
        SD["Staff Dashboard"]
    end

    subgraph Backend["Application Layer - Node.js and Express.js"]
        API["REST API"]
        AUTH["Authentication and Authorization<br/>JWT + Role-Based Access"]
        LOGIC["Business Logic"]
        SERVICES["Application Operations"]

        API --> AUTH
        AUTH --> LOGIC
        LOGIC --> SERVICES
    end

    subgraph Database["Data Layer - MongoDB"]
        DB1[("Customers")]
        DB2[("Product Codes")]
        DB3[("Rewards")]
        DB4[("Redemptions")]
        DB5[("Points Transactions")]
        DB6[("Notifications")]
        DB7[("Activity Logs")]
    end

    C --> UI
    A --> UI
    S --> UI

    UI --> CD
    UI --> AD
    UI --> SD

    CD --> API
    AD --> API
    SD --> API

    SERVICES <--> DB1
    SERVICES <--> DB2
    SERVICES <--> DB3
    SERVICES <--> DB4
    SERVICES <--> DB5
    SERVICES <--> DB6
    SERVICES <--> DB7
```

## 3. Project Structure

The project maintains separate frontend and backend directories.

```text
CustomerLoyaltyRewards/
│
├── client/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── context/
│       ├── pages/
│       ├── services/
│       └── styles/
│
├── server/
│   ├── config/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   └── scripts/
│
├── .env
├── client/
├── server/
├── README.md
├── ASSUMPTIONS.md
├── ARCHITECTURE.md
├── TESTING.md
└── AI_LOG.md
```

The `.env` file is maintained in the project root directory and contains environment-specific configuration.

## 4. Application Layers

### 4.1 Presentation Layer

The React frontend provides separate interfaces and dashboards for three user roles:

- Customers
- Administrators
- Staff members

The presentation layer is responsible for:

- Displaying dashboards and application information.
- Collecting user input through forms.
- Showing points balances and transaction history.
- Displaying available rewards and redemption details.
- Providing product code generation and management interfaces.
- Displaying notifications and activity information.
- Supporting light and dark themes.

### 4.2 Application Layer

The Node.js and Express backend handles the application's business logic and API requests.

Its responsibilities include:

- User registration and authentication.
- Role-based authorization.
- Customer account management.
- Product reward code generation and validation.
- Points calculation and transaction management.
- Reward creation and management.
- Reward redemption and cancellation.
- Physical reward collection verification.
- Notification management.
- Administrative activity tracking.
- Leaderboard data processing.

The backend validates important operations before making changes to the database.

### 4.3 Data Layer

MongoDB stores the application's persistent information.

The main database collections include:

- Customers
- Product Codes
- Rewards
- Redemptions
- Points Transactions
- Notifications
- Activity Logs

Mongoose models define the structure of stored documents and provide database interaction.

## 5. User Roles and Access Control

The system supports three user roles with different permissions.

### 5.1 Customer

Customers can:

- Register and log in to their accounts.
- Claim valid product reward codes.
- View available points and lifetime points earned.
- View points transaction history.
- Browse available rewards.
- Redeem rewards using accumulated points.
- View redemption history.
- Receive and view in-app notifications.
- View the customer leaderboard.

### 5.2 Administrator

Administrators can:

- Access the Admin Dashboard and view system statistics.
- Manage customer accounts, including suspension and reactivation.
- Generate and deactivate product reward codes.
- Create, edit, deactivate and reactivate rewards.
- Create and manage staff accounts.
- View reward redemptions.
- Confirm reward collection.
- View recent administrative activity.

### 5.3 Staff

Staff members can:

- Access the Staff Dashboard.
- Generate product reward codes.
- View pending reward redemptions.
- View collected reward redemptions.
- Confirm physical reward collection.

Staff members cannot access other administrative management functions, such as customer management, reward management or product code deactivation.

Role-based permissions are enforced by the backend to prevent unauthorised access.

## 6. Main Application Workflows

### 6.1 Customer Registration and Login

1. Customer submits registration information.
2. Backend validates the submitted information.
3. Password is securely hashed using bcryptjs.
4. Customer account is stored in MongoDB.
5. During login, the backend verifies the credentials.
6. A JWT is issued after successful authentication.
7. The customer receives access to the Customer Dashboard.

### 6.2 Product Reward Code Generation

1. An authorised Administrator or Staff member opens the code generation section.
2. The user specifies the number of codes to generate.
3. Backend generates unique product reward codes.
4. Each code is assigned its corresponding points value.
5. Generated codes are stored in MongoDB.
6. The generated codes are displayed to the authorised user.

Administrators can also deactivate product codes when required.

### 6.3 Product Code Claiming

1. Customer enters a product reward code.
2. Backend checks whether the code exists.
3. Backend verifies the code's status and validity.
4. If the code is valid and unused, it is marked as claimed.
5. The customer's available points balance is updated.
6. A points transaction is recorded.
7. A notification is created for the customer.

Duplicate or invalid code claims are rejected.

### 6.4 Reward Redemption

1. Customer selects an available reward.
2. Backend checks the customer's points balance and reward stock.
3. If sufficient points are available, the redemption is processed.
4. Points are deducted from the customer's balance.
5. Reward stock is reduced.
6. A unique redemption record is created.
7. The customer receives an in-app notification.

### 6.5 Physical Reward Collection

1. Customer presents the redemption details at the authorised collection location.
2. Staff accesses the Staff Dashboard.
3. Staff views the pending redemption.
4. Staff confirms the physical reward handover.
5. Backend updates the redemption status to Used.
6. Collection information is recorded for tracking purposes.

### 6.6 Redemption Cancellation and Expiry

1. An active redemption may be cancelled or expire after its validity period.
2. Backend verifies that the redemption is eligible for cancellation or expiry.
3. The points spent on the redemption are refunded to the customer.
4. Reserved reward stock is restored.
5. Redemption status is updated.
6. A refund transaction and notification are created.

## 7. Security Architecture

The system implements security measures including:

- Password hashing using bcryptjs.
- JWT-based authentication.
- Backend-enforced role-based access control.
- Unique product reward codes.
- Single-use product code validation.
- Validation of reward redemption requests.
- Protection against unauthorised administrative operations.
- Activity logging for important administrative actions.

These measures help protect customer accounts, points balances and administrative operations.

## 8. Data Integrity

The system uses validation and controlled database updates to maintain data consistency.

For example, when a customer claims a product code:

1. The backend verifies that the code is valid and unused.
2. The code status is updated to claimed.
3. The customer's points balance is increased.
4. A corresponding points transaction is recorded.

Similarly, reward redemption updates the customer's points balance, reward stock and redemption records.

Refund operations restore the customer's points and the reserved reward stock.

These operations help prevent duplicate claims, incorrect points calculations and inconsistent reward availability.

## 9. Development Architecture

Development is carried out incrementally.

The frontend and backend are maintained separately and communicate through REST APIs.

MongoDB Community Edition is used as the development database, while Node.js and Express handle backend execution.

Git and GitHub are used to track source code changes and maintain the project repository.

The application is tested using test accounts, generated product codes and different customer, administrator and staff operations before submission.
