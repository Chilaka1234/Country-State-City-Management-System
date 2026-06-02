# Geo Ledger - Country, State & City Management System

A modern ReactJS application for managing Countries, States, and Cities in a hierarchical structure.

Built using React Functional Components, React Hooks, and Local Storage persistence without any backend services.

---

## Live Features

### Country Management

- Add Country
- Edit Country
- Delete Country
- Confirmation dialogs before edit/delete
- Cascade deletion of all states and cities when a country is removed

### State Management

- Add State
- Edit State
- Delete State
- Confirmation dialogs before edit/delete
- Cascade deletion of all cities when a state is removed

### City Management

- Add City
- Delete City
- Confirmation dialogs before deletion

---

## Additional Features

### Local Storage Persistence

- All countries, states, and cities are automatically saved to Local Storage
- Data remains available after page refresh
- Data persists until manually deleted

### Dark / Light Theme

- Theme toggle available in the application header
- User preference is stored in Local Storage
- Automatically restores previously selected theme

### Responsive Design

- Mobile Friendly
- Tablet Friendly
- Desktop Friendly
- Flexible layouts for all screen sizes

### Modern UI

- Gradient-based dashboard design
- Action-based button colors
- Animated hover effects
- Glassmorphism-inspired cards
- Smooth transitions

---

## Tech Stack

### Frontend

- ReactJS
- React Functional Components
- React Hooks (useState, useEffect)
- JavaScript (ES6+)

### Styling

- CSS3
- CSS Variables
- Flexbox
- Responsive Media Queries
- Gradient Animations

### Storage

- Browser Local Storage

---

## Project Structure

```text
src/
│
├── components/
│   ├── CountryList.jsx
│   ├── StateList.jsx
│   └── CityList.jsx
│
├── App.jsx
├── App.css
├── main.jsx
└── index.css
```

---

## Data Structure

```javascript
[
  {
    id: 1,
    name: "India",
    states: [
      {
        id: 1,
        name: "Karnataka",
        cities: ["Bengaluru", "Mysuru"],
      },
    ],
  },
];
```

---

## Installation

Clone the repository:

```bash
git clone <repository-url>
```

Navigate to the project:

```bash
cd bench_mark
```

Install dependencies:

```bash
npm install
```

Start development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview production build:

```bash
npm run preview
```

---

## CRUD Operations Supported

| Feature             | Country | State | City |
| ------------------- | ------- | ----- | ---- |
| Add                 | ✅      | ✅    | ✅   |
| Edit                | ✅      | ✅    | ❌   |
| Delete              | ✅      | ✅    | ✅   |
| Confirmation Dialog | ✅      | ✅    | ✅   |
| Cascade Delete      | ✅      | ✅    | N/A  |

---

## Assignment Requirements Covered

- React Functional Components
- React Hooks
- Component Hierarchy
- Single Source of Truth
- CRUD Operations
- Confirmation Dialogs
- No Backend
- No APIs
- Plain JavaScript
- Responsive User Interface

---

## Future Enhancements

- User Authentication
- User Profiles
- Protected Routes
- Search Functionality
- Export / Import Data
- Activity Logs
- User-specific Data Storage
- Account Management
- Delete Account Feature

---

## Author

Developed as part of the ReactJS Assignment - Country, State & City Management Application.
