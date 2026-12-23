# Bank Frontend

## Overview

A React app for the Bank API. Users sign up or sign in, open checking and savings accounts, send money by IBAN and manage their cards. Admins manage users, accounts, cards, prizes and statistics.

## Live Application

- **Frontend:** Deployed frontend
- **Backend API:** Deployed Backend
- **Backend Repository:** https://github.com/redha-moh03/bank-backend

## Screenshots

### Home Page

_Add screenshot_

### Feature Page

_Add screenshot_

### Other pages

_Add screenshots_

## Technologies Used

- React
- Vite
- React Router
- Axios
- CSS

## Features

- User registration and login
- Protected routes
- Checking and savings accounts
- Money transfers
- Create a debit card, request a credit card and delete cards
- Savings prize draws
- Account settings
- Admin users, statistics, prizes and transfers

## Project Structure

```text
src/
├── assets/
├── components/
├── context/
├── pages/
│   ├── admin/
│   ├── auth/
│   └── bank/
├── services/
├── App.jsx
├── index.css
└── main.jsx
```

## Getting Started

### Prerequisites

Install the following before running the project:

- Node.js

The [backend API](https://github.com/redha-moh03/bank-backend) has to be working.

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/redha-moh03/bank-frontend.git
cd bank-frontend
```

### 2. Install dependencies

```bash
npm install
```

### 3. Create the environment file

Create a `.env` file in the root directory:

```env
VITE_BACK_END_SERVER_URL=http://localhost:3000
```

### 4. Start the development server

```bash
npm run dev
```

Go to:

```text
http://localhost:5173
```

## Application Routes

| Route                | Page          | Access        |
| -------------------- | ------------- | ------------- |
| `/`                  | Home page     | Public        |
| `/sign-up`           | Registration  | Public        |
| `/sign-in`           | Login         | Public        |
| `/dashboard`         | Dashboard     | Authenticated |
| `/checkings`         | Checking      | Authenticated |
| `/savings`           | Savings       | Authenticated |
| `/cards`             | Cards         | Authenticated |
| `/account`           | Account       | Authenticated |
| `/admins`            | User list     | Admin         |
| `/admins/:userId`    | User details  | Admin         |
| `/admins/statistics` | Statistics    | Admin         |
| `/admins/prizes`     | Prizes        | Admin         |
| `/admins/transfers`  | All transfers | Admin         |

## User Stories

- As a user, I want to sign up and sign in so that my accounts are private.
- As a user, I want to open checking and savings accounts so that I can keep money.
- As a user, I want to send money by IBAN so that I can pay others.
- As a user, I want to add and delete cards so that I can control them.
- As an admin, I want to manage users and cards so that the bank stays safe.

## Future Enhancements

- A not-found page
- Search and filtering

## Team Members

| Name  | GitHub                                        |
| ----- | --------------------------------------------- |
| Redha | [Redha-moh03](https://github.com/redha-moh03) |
|  |

## Credits

Built with the technologies listed above.
