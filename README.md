# Customer Loyalty Rewards System

## Project Overview

The **Customer Loyalty Rewards System** is a MERN-based web application designed for businesses and factories that sell packaged products.

Customers can earn loyalty points by entering unique reward codes found inside product packages. They can accumulate points, browse available rewards, and redeem their points for rewards.

The system provides separate portals for customers, administrators, and staff members. Administrators can manage customers, product codes, rewards, staff accounts, and system activity, while staff members can generate product codes and verify physical reward collection.

## Objectives

- Provide secure registration and login for customers.
- Allow customers to claim loyalty points using unique product codes.
- Prevent duplicate product code claims.
- Maintain customer points balances and transaction history.
- Provide a reward catalogue and points-based redemption.
- Allow administrators to manage customers, product codes, rewards, and staff.
- Allow staff members to manage product code generation and confirm reward collection.
- Maintain activity records and notifications.
- Provide dashboards for monitoring system activity.

## User Roles and Functionalities

### 1. Customer

- Register and log in.
- Claim loyalty points using unique product codes.
- View available points and lifetime points earned.
- View points transaction history.
- Browse available rewards.
- Redeem points for rewards.
- View redemption history.
- Receive in-app notifications.
- View the customer leaderboard.
- Switch between light and dark themes.

### 2. Administrator

- Log in through the administrator portal.
- View dashboard statistics and recent activities.
- View and manage customer accounts.
- Suspend and reactivate customer accounts.
- Generate product reward codes in batches.
- Deactivate product codes.
- Create, edit, deactivate, and reactivate rewards.
- View redemption records.
- Manage staff accounts.
- Monitor system activity.

### 3. Staff

- Log in using administrator-created credentials.
- Generate product reward codes in batches.
- View pending and collected reward redemptions.
- Search and filter redemption records.
- Verify customer redemption codes.
- Confirm physical reward collection.
- View collection information.

## Core Features

- Role-based authentication.
- Customer registration and login.
- Unique, single-use product reward codes.
- Bulk product code generation.
- Automatic points allocation after successful code claims.
- Duplicate code claim prevention.
- Points transaction history.
- Reward catalogue and redemption system.
- Redemption collection verification.
- Customer leaderboard.
- In-app notifications.
- Customer account management.
- Staff account management.
- Reward management.
- Administrative activity logs.
- Light and dark theme support.

## Technology Stack

| Component | Technology |
|---|---|
| Frontend | React.js |
| Frontend Build Tool | Vite |
| Backend | Node.js |
| Backend Framework | Express.js |
| Database | MongoDB Community Edition |
| Database Integration | Mongoose |
| Styling | CSS |
| HTTP Client | Axios |
| Routing | React Router |
| Authentication | JSON Web Token (JWT) |
| Password Hashing | bcryptjs |
| Environment Variables | dotenv |
| Version Control | Git and GitHub |

## Project Structure

```text
CustomerLoyaltyRewards/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   └── styles/
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── config/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── scripts/
│   ├── package.json
│   └── server.js
│
├── README.md
├── AI_LOG.md
├── ASSUMPTIONS.md
├── ARCHITECTURE.md
├── TESTING.md
└── .env.example
```

*Note: The folder structure above represents the main project organization. Adjust individual folder names if your actual repository differs.*

## Prerequisites

Install the following before running the application:

- Node.js and npm.
- MongoDB Community Server.
- Git.
- A code editor such as Visual Studio Code.

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/kasaksinghaniya5-bit/CustomerLoyaltyRewards.git
```

Navigate to the project directory:

```bash
cd CustomerLoyaltyRewards
```

### 2. Install Backend Dependencies

```bash
cd server
npm install
```

### 3. Configure Environment Variables

Create a `.env` file inside the `server` directory.

Refer to `.env.example` for the required environment variable names and placeholder values.

Replace the placeholders with your local configuration. Never upload actual passwords, database credentials, or secret keys to GitHub.

### 4. Start the Backend Server

From the `server` directory, run:

```bash
npm run dev
```

The backend development server runs on port `5000` in the current local configuration.

### 5. Install Frontend Dependencies

Open another terminal:

```bash
cd CustomerLoyaltyRewards/client
npm install
```

### 6. Start the Frontend Application

```bash
npm run dev
```

Vite starts the frontend development server, normally at:

```text
http://localhost:5173
```

Open this address in your browser to access the application.

## Database

The application uses MongoDB Community Edition with Mongoose for database operations.

MongoDB stores information related to:

- Customer and staff accounts.
- Product reward codes.
- Rewards.
- Points transactions.
- Redemption records.
- Notifications.
- Administrative activity logs.

Ensure that MongoDB is running and the database connection is configured before starting the backend.

## Security Features

- Password hashing using bcryptjs.
- JWT-based authentication.
- Role-based access control.
- Protected application routes.
- Unique product reward codes.
- Prevention of duplicate code claims.
- Customer account suspension controls.
- Environment-based secret configuration.

## Testing

The application is tested through functional and manual testing of its major modules.

Testing covers authentication, product code generation, duplicate code prevention, points allocation, reward redemption, redemption collection, customer management, and notifications.

Detailed test cases and results are documented in **[TESTING.md](TESTING.md)**.

## AI-Assisted Development

AI tools were used as development assistants for understanding code, debugging, improving UI styling, implementing features, and preparing documentation.

The development process involved reviewing generated suggestions, testing changes, identifying incorrect outputs, and correcting issues.

Detailed prompts, interactions, mistakes, and corrections are documented in **[AI_LOG.md](AI_LOG.md)**.

## Assumptions and Design Decisions

Certain implementation decisions were made where requirements needed clarification.

These decisions and their justifications are documented in **[ASSUMPTIONS.md](ASSUMPTIONS.md)**.

## Architecture

The application follows a client-server architecture.

React handles the user interface, Express and Node.js handle application logic and API requests, and MongoDB stores application data.

The detailed architecture, technology choices, data models, and system diagram are documented in **[ARCHITECTURE.md](ARCHITECTURE.md)**.

## Deployment

**Current deployment status:** Local development.

A public deployment link will be added if the application is deployed.

## Version Control

The project is maintained using Git and GitHub.

Meaningful commits are used to document development progress, feature implementation, bug fixes, and documentation updates.

**GitHub Repository:**  
https://github.com/kasaksinghaniya5-bit/CustomerLoyaltyRewards

## Author

**Kasak**
