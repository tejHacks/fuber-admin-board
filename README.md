# Fuber Admin Portal

The Fuber Admin Portal is a robust and intuitive web application designed to empower administrators with comprehensive control over the Fuber ride-hailing ecosystem. Built with cutting-edge web technologies, it offers a streamlined interface for managing riders, drivers, trips, finances, and support, ensuring smooth operations and an exceptional user experience. 🚗📊

## 🛠️ Getting Started

Follow these steps to set up the Fuber Admin Portal locally on your machine.

### Prerequisites

Ensure you have Node.js (v18+) and npm/yarn installed.

### Clone the Repository
Start by cloning the project repository to your local machine:

```bash
git clone git@github.com:exodox-corp/frontend-admin.git
cd frontend-admin
```

### Install Dependencies
Install all required project dependencies using your preferred package manager:

```bash
npm install
# or
yarn install
```

### Environment Variables
This project is primarily a frontend application and does not directly manage sensitive backend credentials. However, it is designed to interact with a Fuber backend API. If you are running a local or staging backend, you might need to configure the API base URL. Create a `.env.local` file in the project root with the following (example):

```
# Example (if an API endpoint is needed)
NEXT_PUBLIC_API_BASE_URL=http://localhost:3001/api/v1
```

### Run the Development Server
Once dependencies are installed, you can start the development server:

```bash
npm run dev
# or
yarn dev
```

The application will be accessible at `http://localhost:3000` (or another port if 3000 is occupied).

## 🚀 Usage

Upon successful installation and launching the development server, you can access the Fuber Admin Portal in your web browser.

### Login
Navigate to the login page (e.g., `http://localhost:3000/login`). Enter your administrative credentials to gain access to the dashboard. The login interface is designed for simplicity and security.

### Dashboard Overview
After logging in, you will be redirected to the main dashboard. This central hub provides a comprehensive overview of the Fuber ecosystem, featuring:
-   **Statistical Cards**: Quick insights into total rides, completed rides, cancelled rides, and ongoing rides, providing real-time operational metrics.
-   **Ride Analytics Chart**: A visual representation of ride activity over time, aiding in trend analysis and decision-making.
-   **Recent Rides Table**: A real-time view of the latest ride requests, their status, involved riders, and drivers.
-   **Ongoing Trip Map**: A dynamic map displaying live trip movements and key pickup/destination points.
-   **Driver Status**: A radial chart indicating the percentage of online vs. offline drivers, essential for managing driver availability.
-   **Recent Support Tickets**: An overview of new, open, and completed support tickets, ensuring timely resolution of user issues.
-   **Flagged Users List**: Identifies users (riders/drivers) that have been reported multiple times, requiring administrative attention.

### Navigation
The left-hand sidebar allows you to navigate through various sections of the portal, each providing specialized tools and information:
-   **Riders**: Manage rider profiles, view individual ride histories, and address any rider-related concerns or complaints.
-   **Drivers**: Oversee driver activities, approval statuses, performance metrics, and categorization (e.g., Economy, VIP, Electric).
-   **Trip Management**: Provides a detailed view and management capabilities for ongoing, scheduled, past, and cancelled trips.
-   **Finance & Payment**: Monitor financial transactions, review payment processing, and access comprehensive financial summaries.
-   **Support Center**: Dedicated section for handling user support tickets, tracking their status, and facilitating issue resolution.
-   **Review & Feedback**: Access and analyze rider and driver feedback to continuously improve service quality and address concerns.
-   **Settings**: Configure portal-wide settings, user permissions, and other administrative preferences.

### Rider and Trip Details
Each list item in tables (e.g., Riders List, Trip Management) typically provides an action to "View Profile" or "View Details", leading to a dedicated page with in-depth information. These detail pages offer a complete breakdown of individual rider activities, trip specifics, ratings, complaints, and more.

## ✨ Features

-   **Comprehensive Dashboard**: Get a high-level overview of key metrics, ride analytics, and operational statuses at a glance.
-   **Rider Management**: Efficiently view, sort, and manage rider profiles, including their trip history, ratings, and account status.
-   **Driver Management**: Monitor driver statuses, categorize drivers (Economy, VIP, Electric), and handle approval workflows.
-   **Real-time Trip Tracking**: Visualize ongoing trips on an interactive map, and manage scheduled, past, and cancelled rides.
-   **Financial Oversight**: Track earnings, payments, and financial summaries within the Fuber ecosystem.
-   **Support Ticket System**: Manage and resolve user support tickets with detailed tracking.
-   **User Feedback & Reviews**: Access and analyze rider and driver feedback to ensure service quality.
-   **Secure Authentication**: Robust login system for administrative access.
-   **Responsive Design**: Optimized for various screen sizes, ensuring accessibility across devices.

## 💻 Technologies Used

This project leverages a modern web development stack to deliver a high-performance and scalable administrative interface.

| Technology      | Description                                                                                     | Link                                         |
| :-------------- | :---------------------------------------------------------------------------------------------- | :------------------------------------------- |
| Next.js         | A React framework for building full-stack web applications.                                     | [Next.js](https://nextjs.org)                |
| React           | A JavaScript library for building user interfaces.                                              | [React](https://react.dev)                   |
| TypeScript      | A strongly typed superset of JavaScript that compiles to plain JavaScript.                      | [TypeScript](https://www.typescriptlang.org) |
| Tailwind CSS    | A utility-first CSS framework for rapidly building custom designs.                              | [Tailwind CSS](https://tailwindcss.com)      |
| Shadcn/UI       | A collection of reusable components built with Radix UI and Tailwind CSS.                       | [Shadcn/UI](https://ui.shadcn.com)           |
| Recharts        | A composable charting library built on React components.                                        | [Recharts](https://recharts.org)             |
| Zustand         | A fast, scalable, and tiny state-management solution for React.                                 | [Zustand](https://zustand-bear.pmnd.rs)      |
| ESLint          | Pluggable and configurable linter tool for identifying and reporting on patterns in JavaScript. | [ESLint](https://eslint.org)                 |

## 🤝 Contributing

We welcome contributions to enhance the Fuber Admin Portal! To contribute, please follow these guidelines:

*   **Fork the repository**.
*   **Create a new branch** for your feature or bug fix: `git checkout -b feature/your-feature-name`.
*   **Make your changes** and ensure the code adheres to the project's coding standards.
*   **Commit your changes** with a clear and concise message: `git commit -m "feat: Add new dashboard widget"`.
*   **Push your branch** to your forked repository.
*   **Open a Pull Request** to the `main` branch of this repository, describing your changes in detail.

Your contributions help make Fuber Admin Portal even better! Thank you! ✨

## ✍️ Author

The Fuber Admin Portal is developed and maintained by Exodox Corp.

-   **LinkedIn**: [Your LinkedIn Profile](https://linkedin.com/in/your-username)
-   **Twitter**: [Your Twitter Handle](https://twitter.com/your-username)
-   **Portfolio**: [Your Portfolio Website](https://yourportfolio.com)

## 🏅 Badges

[![GitHub Workflow Status](https://img.shields.io/github/actions/workflow/status/exodox-corp/frontend-admin/main.yml?branch=main)](https://github.com/exodox-corp/frontend-admin/actions/workflows/main.yml)
[![TypeScript](https://img.shields.io/badge/Language-TypeScript-blue?logo=typescript)](https://www.typescriptlang.org/)
[![Next.js](https://img.shields.io/badge/Framework-Next.js-black?logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/Library-React-61DAFB?logo=react)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Styling-Tailwind_CSS-38B2AC?logo=tailwind-css)](https://tailwindcss.com/)
[![ESLint](https://img.shields.io/badge/Code_Quality-ESLint-4B32C3?logo=eslint)](https://eslint.org/)

[![Readme was generated by Dokugen](https://img.shields.io/badge/Readme%20was%20generated%20by-Dokugen-brightgreen)](https://www.npmjs.com/package/dokugen)****