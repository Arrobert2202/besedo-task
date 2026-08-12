# Employee Records Manager

A full-stack CRUD application for managing employee records, featuring a sortable/filterable data table, modal forms with validation, and a responsive layout.

---

## Tech Stack

| Layer      | Technology                                       |
|------------|--------------------------------------------------|
| Frontend   | React 19, Vite, CSS Modules, react-router-dom v7 |
| Backend    | Node.js, Express v5, in-memory data store        |
| Testing    | Vitest (frontend), Jest + Supertest (backend)    |

---

## Features

- Table with 9 columns and 200 seeded records
- Add, Edit, and Delete records via animated pop-up modals
- Delete confirmation dialog
- Modal closes via ESC key, X button, or clicking outside
- Scroll-lock with scrollbar-width compensation (no page shift)
- Animated modal open/close (opacity + transform transitions)
- URL reflects modal state — shareable links open the correct modal
- No jQuery
- Sortable columns (ascending/descending toggle, `aria-sort`)
- Live text search/filter across all fields
- Required-field and email format validation with inline error messages (client + server)
- Custom date picker to prevent clipping/overlapping issues on mobile browsers
- Full WAI-ARIA accessibility (inert modal, aria-labels, accessible inputs, autocomplete)
- Full keyboard Tab navigation inside modal
- Focus trapped inside modal while open
- Focus returned to triggering element on close
- REST API with full CRUD (GET, POST, PUT, DELETE)
- Responsive layout — card view on mobile (640px and below), table on desktop

---

## Prerequisites

- **Node.js** v18 or higher
- **npm** v9 or higher

---

## Getting Started

### 1. Clone the repository

```bash
git clone <repository-url>
cd besedo-task
```

### 2. Install dependencies

```bash
# Install server dependencies
cd server
npm install

# Install client dependencies
cd ../client
npm install
```

### 3. Run the backend

```bash
cd server
npm run dev
```

The API server starts at `http://localhost:3001`.

### 4. Run the frontend

In a separate terminal:

```bash
cd client
npm run dev
```

The app opens at `http://localhost:5173`.

---

## Running Tests

### Backend (Jest + Supertest)

```bash
cd server
npm test
```

### Frontend (Vitest)

```bash
cd client
npm test
```

---

## Project Structure

```
besedo-task/
├── client/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ConfirmDialog/
│   │   │   ├── Modal/
│   │   │   ├── RecordForm/
│   │   │   └── RecordsTable/
│   │   ├── hooks/
│   │   │   ├── useFocusTrap.js
│   │   │   ├── useRecords.js
│   │   │   └── useScrollLock.js
│   │   ├── tests/
│   │   │   └── validateRecord.test.js
│   │   ├── utils/
│   │   │   └── validateRecord.js
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
└── server/
    ├── data/
    │   └── db.js
    ├── routes/
    │   └── records.js
    ├── tests/
    │   └── records.test.js
    ├── app.js
    ├── index.js
    └── package.json
```

---

## API Reference

| Method | Endpoint            | Description         | Body                      | Response                              |
|--------|---------------------|---------------------|---------------------------|---------------------------------------|
| GET    | `/api/records`      | Get all records     | —                         | `200` Array of records                |
| GET    | `/api/records/:id`  | Get a single record | —                         | `200` Record / `404`                  |
| POST   | `/api/records`      | Create a new record | Record object (see below) | `201` Created record / `422` Errors   |
| PUT    | `/api/records/:id`  | Update a record     | Record object (see below) | `200` Updated record / `404` / `422`  |
| DELETE | `/api/records/:id`  | Delete a record     | —                         | `204` No content / `404`              |

**Record object fields:**

| Field        | Type   | Required |
|--------------|--------|----------|
| `firstName`  | string | yes      |
| `lastName`   | string | yes      |
| `email`      | string | yes      |
| `department` | string | yes      |
| `position`   | string | yes      |
| `status`     | string | yes      |
| `salary`     | number | yes      |
| `startDate`  | string | yes      |

---

## Notes

- **In-memory store:** All data lives in memory on the server. Records reset to the 200 seeded entries on every server restart.
- **No authentication:** This application has no auth layer. All endpoints are publicly accessible.
