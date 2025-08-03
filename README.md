Healthcare Appointment Booking Interface
A responsive and performance-optimized React + TypeScript web application that allows users to:

View a list of doctors

Search and filter doctors by name or specialization

View individual doctor profiles

Book appointments through a simple form

 Tech Stack
 Core Tools & Libraries:
React 19 (with Hooks) – Frontend framework

TypeScript – Type-safe development

React Router DOM v6 – Page navigation

CSS3 – Custom, clean, and responsive styling

HTML5 – Semantic markup

localStorage Caching (with TTL) – For performance boost

Custom Loader – While fetching data

Lazy Loading Images – Faster image rendering

src/
├── components/      # UI building blocks
├── pages/           # Page views (Home, Profile)
├── utils/           # Utility functions (cache logic)
├── App.tsx          # Routes config
├── index.tsx        # Entry point
├── index.css        # Global styles
public/
├── doctors.json     # Static doctor data


 Features
Doctor Listing with Cards

Search bar with live filtering

Individual Doctor Profile page

Booking Form with validation

Appointment success confirmation

Mobile & tablet responsive

Spinner while loading data

Cached doctor data in localStorage

Smooth hover transitions

| Feature                      | Notes                                            |
| ---------------------------- | ------------------------------------------------ |
|  Backend API                 | Replace static `doctors.json` with live API      |
|  Form persistence            | Save unfinished appointment form in localStorage |
|  Doctor availability slots   | Add date-based slot picker                       |
|  PWA Support                 | Installable + offline mode                       |
|  AI-powered recommendation   | Show suggested doctors based on symptoms         |
|  Authentication              | Role-based login (admin, user)                   |
|  Appointment history         | View/manage past appointments                    |


 Challenges Faced & Solutions

 React Router Confusion (v6+)
Problem: New Routes API broke with older nested route styles.

Solution: Used element={<Component />} syntax and ensured paths matched current version.

Data Fetching Experience
Problem: On slow networks, profile page felt empty before data loaded.

Solution: Added a custom CSS spinner and fallback UI.