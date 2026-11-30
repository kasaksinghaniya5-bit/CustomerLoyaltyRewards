# AI Usage Log

## 1. Overview

AI tools were used during the development of the Customer Loyalty Rewards System to assist with project planning, understanding MERN stack concepts, implementing features, debugging errors, and improving the user interface.

AI assistance was primarily used as a learning and development aid. Suggestions and generated code were reviewed, modified when necessary, and tested to ensure they met the project's requirements.

## 2. Key AI Interactions
### Interaction 1:
what will be shown here

**RECENT ACTIVITY**

## Latest System Activity

◌

### No recent activity

Customer claims, redemptions, and other system activity will appear here.

In admin dashboard

### AI Answer
That section is meant to work as an **Admin Activity Feed** — basically, a live history of what's happening across the Customer Loyalty Rewards System.

Instead of showing just statistics, it will help the admin monitor recent actions.

### **What should appear under Recent Activity?**

I'd recommend these activities:

**New customer registered**

Rahul Patel created an account

2 minutes ago

**Reward redeemed**

Priya Shah redeemed Wireless Earbuds for 500 points

15 minutes ago

**Product code claimed**

A customer claimed a code and earned 50 points

30 minutes ago

**Reward collected**

Staff verified the collection of Wireless Earbuds

1 hour ago

**Customer suspended**

Admin suspended a customer account

2 hours ago

Illustrative examples — these aren't actual recorded activities.

### **My recommendation**

Include these six activity types:

1. Customer registration
2. Product code claimed
3. Points earned
4. Reward redeemed
5. Reward collected
6. Customer suspended/reactivated

Each activity should show:

- Action description
- Customer name (where applicable)
- Relevant reward or points information
- Date and time

**One important thing:** Your current section is displaying the empty-state message. We need to connect it to actual backend activity records; simply adding sample text would not make it dynamic.

I'd suggest showing the **latest 10 activities**, newest first, with a small "View All" option later.

That would make your admin dashboard feel much more like a real management system. 🚀

## 3. AI Mistakes and Corrections

### AI Mistake 1: Duplicate Code and Two Versions of Validation Logic

**What AI Got Wrong:**

During the implementation of the customer registration page, two versions of the validation logic were accidentally included in the same `Register.jsx` file.

The newer version contained the complete registration functionality, including:
- Username validation.
- Password length validation.
- Password confirmation.
- API integration for registration.
- Loading and success messages.
- Error handling.

However, an older version of the validation code was also left outside the `handleSubmit` function. This created duplicate code and incorrect function structure, resulting in a Babel compilation error.

**How the Mistake Was Identified:**

The issue was identified when the registration page failed to compile. On reviewing the code, it became clear that the old validation logic was still present after the updated `handleSubmit` function.

**Correction:**

The duplicate validation code was removed, and the missing closing curly bracket was added to properly close the `Register` component.

The updated registration logic was retained without changing its functionality.

**Verification:**

The file was saved and checked again to confirm that the duplicate code and component structure issue had been corrected.

---

### AI Mistake 2: Incorrect Transaction Display for Refunds

**What AI Got Wrong:**

During the implementation of reward cancellation and refund functionality, the refund transaction was displayed as `-100` instead of `+100` in the customer's transaction history.

A refund should increase the customer's available points, not decrease them.

**How the Mistake Was Identified:**

The issue was noticed when the transaction history displayed:

`Refund for cancelled Test Reward: -100`

The expected display was `+100` because the points had been returned to the customer.

**Correction:**

The frontend transaction display condition was updated to treat both `earned` and `refunded` transaction types as positive values.

The following condition was used:

```jsx
{transaction.type === "earned" || transaction.type === "refunded"
  ? "+"
  : "-"}
{transaction.points.toLocaleString("en-IN")}
```

The backend refund calculation was already adding the redeemed points back to the customer's available balance. Therefore, only the frontend display logic needed correction.

**Verification:**

The transaction history was refreshed and checked to ensure that refunded points were displayed with a positive sign.

The expected display was:

`Refund for cancelled Test Reward: +100`

## 4. User Suggestions, Feedback and AI Responses

### Suggestion 1: Adding Product Code Generation to the Staff Account

**My Suggestion:**

Initially, the Staff Dashboard only provided reward collection functionality, including:
- Viewing pending rewards.
- Viewing collected rewards.
- Marking rewards as collected.

I suggested adding Product Code Generation to the Staff account so that staff members could generate loyalty codes without depending on the Admin account.

**AI Assistant's Response:**

The AI suggested extending the Staff Dashboard with a separate Product Code Generation section while retaining the existing reward collection functionality.

The proposed Staff Dashboard structure included:

1. **Product Code Generation**
   - Generate product codes.
   - Select the quantity of codes.
   - View recently generated codes.

2. **Pending Rewards**
   - View pending reward redemptions.
   - Mark rewards as collected.

3. **Collected Rewards**
   - View previously collected rewards.

The AI also highlighted the importance of role-based authorization. Staff should receive permission to generate product codes without gaining access to other administrative features.

The proposed permission structure was:

| Feature | Admin | Staff |
|---|:---:|:---:|
| Generate product codes | Yes | Yes |
| Deactivate product codes | Yes | No |
| Manage customers | Yes | No |
| Manage rewards | Yes | No |
| View redemptions | Yes | Yes |
| Mark rewards as collected | Yes | Yes |
| Access Admin Dashboard | Yes | No |

**Outcome:**

The suggestion was implemented successfully. Product Code Generation was added to the Staff Dashboard, allowing staff members to generate product codes without requiring Admin access.

The existing reward collection functionality was retained, including pending and collected reward tables and the Mark as Collected option.

Backend authorization was also updated to allow both Admin and Staff to generate product codes while keeping other administrative permissions restricted to Admin.

---

## 5. Lessons Learned

- AI assistance helped in understanding unfamiliar concepts and learning how different parts of the MERN stack work together.
- Breaking complex development tasks into smaller steps made implementation easier to understand and manage.
- AI-generated code and suggestions needed to be reviewed and tested before being integrated into the project.
- Debugging helped improve understanding of frontend logic, backend functionality, database connectivity, and application errors.
- Identifying incorrect AI suggestions highlighted the importance of independent verification and critical thinking.
- User feedback and requirements played an important role in improving the application's functionality and user experience.
- AI was used as a supporting development tool, while project decisions, implementation, and final verification remained part of the development process.