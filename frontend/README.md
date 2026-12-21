# OpsPulse — Incident Management Dashboard

## 1. Project Name and Description
**OpsPulse** is a full-stack MERN (MongoDB, Express.js, React.js, Node.js) web application built to help engineering and operations teams report, monitor, search, and triage service incidents in real time.

Instead of tracking production outages across scattered chat messages or spreadsheets, OpsPulse provides a centralized dashboard with severity-based metrics, instant filtering, and persistent database storage.

---

## 2. Features and Functionality
- **Report New Incidents:** Controlled React form with client-side validation for title, service name, severity (`LOW`, `MEDIUM`, `HIGH`), and description, including duplicate-submission prevention.
- **Live Incident Feed:** Fetches persisted incidents from MongoDB via REST APIs and updates the UI immediately upon new incident creation without page reloads.
- **Real-Time Severity Metrics:** Summary cards displaying live counts for Total, High, Medium, and Low severity incidents.
- **Search and Filter:** Instant client-side keyword search across title, service name, and description, combined with a severity dropdown filter.
- **Error and Loading States:** Graceful handling of loading states, empty states, form validation errors, and backend connectivity issues.

---

## 3. Technologies Used
- **Frontend:** React.js (Vite), JavaScript (ES6+), CSS3
- **Backend:** Node.js, Express.js
- **Database:** MongoDB (Mongoose ODM)
- **API Communication:** Fetch API / RESTful JSON Endpoints
- **AI Development Tool:** Code0 VS Code Extension (`frigga.code0`)
- **Version Control:** Git & GitHub

---

## 4. Application Architecture
The application follows a decoupled client-server architecture:

- **`frontend/` (React + Vite):**
  - `src/App.jsx` — Root container managing global incident state, API orchestration, search/filter logic, and severity statistics.
  - `src/components/IncidentForm.jsx` — Controlled form component with validation and loading state protection.
  - `src/components/IncidentList.jsx` — Presentational component rendering incident cards with color-coded severity badges.
  - `src/services/incidentApi.js` — Dedicated API service layer abstracting HTTP `GET` and `POST` requests.
- **`backend/` (Node.js + Express + MongoDB):**
  - Express REST API exposing `/api/incidents` endpoints (`GET`, `POST`) with CORS middleware, schema validation, and centralized error handling.
  - MongoDB database storing structured incident documents with timestamps.

---

## 5. Setup and Installation Instructions

### Prerequisites
- Node.js (v18 or higher)
- npm (v9 or higher)
- MongoDB (Local instance or MongoDB Atlas URI)

### Clone the Repository
```bash
git clone [https://github.com/](https://github.com/)<your-username>/opspulse-incident-dashboard.git
cd opspulse-incident-dashboard
