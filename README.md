# Employee Dashboard

A React-based employee management application with mock authentication, built as a web developer assignment. The dashboard provides a clean interface for managing employee records without backend integration.

## Key Features

- **Mock Authentication**: Simple login with localStorage-based session management
- **Employee CRUD Operations**: Add, edit, delete, and manage employee records
- **Employee Filters**: Search by name, filter by gender and status
- **Print Support**: Export employee data in a print-friendly format
- **Responsive Design**: Built with Tailwind CSS for modern UI/UX

## Tech Stack

- React
- React Router DOM
- Tailwind CSS
- Context API (state management)
- localStorage (data persistence)
- country-state-city library

## Project Structure

```
src/
├── components/
│   ├── EmployeeTable.jsx
│   ├── EmployeeForm.jsx
│   └── Modal.jsx
├── context/
│   └── EmployeeContext.jsx
├── pages/
│   ├── Login.jsx
│   └── Dashboard.jsx
└── App.jsx
```

## Getting Started

```bash
git clone <repository-url>
npm install
npm run dev
```

Open http://localhost:5173 in your browser.

## Notes

- Frontend-only application with mocked authentication
- Employee data stored in localStorage
- Images stored as base64 for preview
- Form validation on mandatory fields
