<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/7cdf2e32-de77-4deb-a0f6-28a9909d6a5b" />

<img width="1920" height="1080" alt="Screenshot (1259)" src="https://github.com/user-attachments/assets/d8886163-ace5-43ed-bee6-a7ac967fe91e" />

# OpsPulse — Incident Management Dashboard

## 1. Project Name and Description
**OpsPulse** is a full-stack MERN (MongoDB, Express.js, React.js, Node.js) web application designed for engineering and operations teams to report, monitor, search, and triage service incidents in real time.

Instead of tracking outages across scattered chat threads or spreadsheets, OpsPulse centralizes operational incidents into a single dashboard with live severity counters, instant filtering, and persistent MongoDB storage.

---

## 2. Features and Functionality
- **Report New Incidents:** Controlled React form with client-side validation for title, service name, severity (`LOW`, `MEDIUM`, `HIGH`), and description, including duplicate-submission prevention while requests are in flight.
- **Live Incident Feed:** Retrieves persisted incidents from MongoDB through Express REST APIs and immediately updates the UI when a new incident is created without requiring a page reload.
- **Real-Time Severity Metrics:** Summary cards displaying live counts for Total, High, Medium, and Low severity incidents.
- **Search and Severity Filtering:** Instant client-side keyword search across incident title, service name, and description, paired with a severity filter dropdown (`ALL`, `HIGH`, `MEDIUM`, `LOW`).
- **Validation & Error Handling:** Handles loading states, empty filter states, form validation errors, and backend connectivity failures cleanly.

---

## 3. Technologies Used
- **Frontend:** React.js (Vite), JavaScript (ES6+), CSS3
- **Backend:** Node.js, Express.js
- **Database:** MongoDB (Mongoose ODM)
- **API Layer:** Fetch API / RESTful JSON Endpoints
- **AI Development Tool:** Code0 VS Code Extension (`frigga.code0`)
- **Version Control:** Git & GitHub

---

## 4. Application Architecture
OpsPulse follows a decoupled client-server architecture:

- **`frontend/` (React + Vite):**
  - `src/App.jsx` — Root container managing global incident state, API orchestration, search/filter logic, and severity summary counts.
  - `src/components/IncidentForm.jsx` — Controlled form component with input validation and submission lock state.
  - `src/components/IncidentList.jsx` — Presentational component rendering incident cards with color-coded severity badges, status, and timestamps.
  - `src/services/incidentApi.js` — Dedicated service module encapsulating `GET` and `POST` calls to the backend REST API.
- **`backend/` (Node.js + Express + MongoDB):**
  - Express REST API exposing `/api/incidents` endpoints with CORS enabled, input validation, and structured error responses.
  - MongoDB collection persisting incident documents (`title`, `serviceName`, `severity`, `description`, `status`, `createdAt`).

---

## 5. Setup and Installation Instructions

### Prerequisites
- Node.js (v18 or higher)
- npm (v9 or higher)
- MongoDB (Local instance or MongoDB Atlas connection URI)


