<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/7cdf2e32-de77-4deb-a0f6-28a9909d6a5b" />

<img width="1920" height="1080" alt="Screenshot (1259)" src="https://github.com/user-attachments/assets/d8886163-ace5-43ed-bee6-a7ac967fe91e" />
OpsPulse — Incident Management Dashboard
# OpsPulse — Incident Management Dashboard

> A full-stack MERN operational dashboard for engineering teams to report, monitor, search, and triage service incidents in real time.

---

## 1. Project Name and Description

**OpsPulse** is a full-stack **MERN** (MongoDB, Express.js, React.js, Node.js) web application designed for engineering and operations teams to report, monitor, search, and triage service incidents in real time.

Instead of tracking production outages across scattered chat threads or spreadsheets, OpsPulse centralizes operational incidents into a single dashboard with live severity counters, instant filtering, and persistent MongoDB storage.

---

## 2. Features and Functionality

- **Report New Incidents:** Controlled React form with client-side validation for title, service name, severity (`LOW`, `MEDIUM`, `HIGH`), and description, including duplicate-submission prevention while requests are in flight.
- **Live Incident Feed:** Fetches persisted incidents from MongoDB through Express REST APIs and immediately prepends newly created incidents to the UI without requiring a page reload.
- **Severity Metrics:** Summary cards displaying live counts for **Total**, **High**, **Medium**, and **Low** severity incidents across all recorded entries.
- **Search and Severity Filtering:** In-memory, case-insensitive keyword search across incident title, service name, and description, paired with an exact severity filter dropdown (`ALL`, `HIGH`, `MEDIUM`, `LOW`).
- **Validation & Error Handling:** Clean handling of loading states, empty filter states, form validation errors, and backend connectivity issues.

---

## 3. Technologies Used

| Layer | Technology |
| :--- | :--- |
| **Frontend** | React.js (Vite), JavaScript (ES6+), CSS3 |
| **Backend** | Node.js, Express.js |
| **Database** | MongoDB (Mongoose ODM) |
| **API Layer** | Fetch API / RESTful JSON Endpoints |
| **AI Development Tool** | Code0 / CodeZero VS Code Extension (`frigga.code0`) via GitHub Copilot CLI |
| **Version Control** | Git & GitHub |

---

## 4. Application Architecture

OpsPulse follows a decoupled client-server architecture:

```text
opspulse/
├── backend/
│   └── models/
│       └── Incident.model.js       # Mongoose schema with required fields & enum validation
├── frontend/
│   └── src/
│       ├── App.jsx                 # Global state, API orchestration, search/filter & summary counts
│       ├── components/
│       │   ├── IncidentForm.jsx    # Controlled form, whitespace validation & submit locking
│       │   └── IncidentList.jsx    # Incident cards with color-coded severity badges & timestamps
│       └── services/
│           └── incidentApi.js      # Dedicated GET & POST service layer
├── screenshots/
│   ├── dashboard.png
│   └── code0-review.png
└── README.md
```

- **Frontend (`frontend/`):** React + Vite client handling state management, form validation, in-memory search/filtering, and UI rendering.
- **Backend (`backend/`):** Node.js + Express REST API exposing `/api/incidents` endpoints with CORS middleware, schema validation, and structured error handling backed by MongoDB.

---

## 5. Setup and Installation Instructions

### Prerequisites
- **Node.js** (v18 or higher)
- **npm** (v9 or higher)
- **MongoDB** (Local instance or MongoDB Atlas connection URI)

### 1. Clone the Repository
```bash
git clone [https://github.com/RupeshBorse17/opspulse-incident-dashboard.git](https://github.com/RupeshBorse17/opspulse-incident-dashboard.git)
cd opspulse-incident-dashboard
```

### 2. Backend Setup
```bash
cd backend
npm install
```

Create a `.env` file inside the `backend/` folder:
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

### 3. Frontend Setup
```bash
cd ../frontend
npm install
```

> **Note:** Verify that the API base URL in `frontend/src/services/incidentApi.js` matches your running backend server port (default: `http://localhost:5000`).

---

## 6. Instructions to Run the Application

### Start the Backend Server
```bash
cd backend
npm run dev
```

### Start the Frontend Development Server
Open a second terminal window:
```bash
cd frontend
npm run dev
```

Open **`http://localhost:5173`** in your browser to access the OpsPulse Dashboard.

---

## 7. Screenshots

### Dashboard View
![OpsPulse Dashboard](./screenshots/dashboard.png)

### Code0 / CodeZero Review Session
![Code0 Review Session](./screenshots/code0-review.png)

---

## 8. AI Development Experience (Code0)

During this assessment, I installed and authenticated the **Code0 / CodeZero VS Code Extension (`frigga.code0`)** using the GitHub Copilot CLI (`copilot login`). I used CodeZero directly inside the repository to trace form validation and filtering logic end to end across both frontend and backend files, uncover subtle edge cases, and confirm schema-to-UI consistency. Every finding returned by CodeZero was cross-checked manually against the source files and tested in the browser UI.

---

## 9. Specific Tasks Where Code0 Was Used

### Task 1: Form Validation & Backend Schema Audit (`IncidentForm.jsx` & `Incident.model.js`)
- **How Code0 helped:** Traced `handleSubmit` validation rules (`trim()`, empty-field rejection, submit button locking) alongside `backend/models/Incident.model.js` required fields and severity/status enums. It surfaced gaps such as missing length limits, missing HTML `required` attributes, lack of backend trimming on `description` and `serviceName`, and generic error messaging.
- **Independent verification:** Manually tested blank and whitespace-only inputs and reviewed `handleSubmit` and schema definitions across `IncidentForm.jsx` and `Incident.model.js`.
- **Final outcome:** Confirmed reliable client-side validation and duplicate-submit protection while documenting backend validation gaps for future hardening.

### Task 2: In-Memory Search & Filtering Review (`App.jsx`)
- **How Code0 helped:** Traced `searchQuery` matching, exact `severityFilter` checks, prepending newly created incidents, and unfiltered summary cards. It flagged edge cases including untrimmed search queries, potential `.toLowerCase()` errors on non-string API fields, and the lack of a clear-filters control.
- **Independent verification:** Tested combined search and severity filtering (`ALL`, `HIGH`, `MEDIUM`, `LOW`) live in the dashboard and verified that summary card counts reflect the complete dataset.
- **Final outcome:** Confirmed predictable filtering behavior and recorded exact edge cases in Known Limitations.

### Task 3: Severity Fallback Consistency Check (`IncidentList.jsx` vs. `App.jsx`)
- **How Code0 helped:** Identified a consistency edge case where `IncidentList.jsx` falls back to displaying `LOW` when a record's severity is missing, whereas `App.jsx` filtering does not treat missing severity as `LOW`.
- **Independent verification:** Checked the corresponding lines in both components to confirm how missing or malformed severity values are rendered versus filtered.
- **Final outcome:** Documented the mismatch clearly as a tracked edge case for future fixing.

---

## Known Limitations & Future Improvements

- **No Authentication:** Operates as an open single-team dashboard without user login or role-based access control.
- **Validation Hardening:** Input length limits, HTML `required` attributes, backend trimming on `description` and `serviceName`, and surfacing specific server validation errors in the UI are planned next.
- **Filtering Edge Cases:** Client-side search does not trim leading/trailing spaces, assumes string API fields before calling `.toLowerCase()`, lacks a dedicated "Clear Filters" button, and keeps summary cards unfiltered.
- **Missing Severity Fallback Mismatch:** `IncidentList.jsx` renders missing severity as `LOW`, while `App.jsx` filtering excludes records without an explicit uppercase enum value.
- **Scalability & Lifecycle Actions:** Search and filtering run in memory rather than using server-side pagination and indexing; UI controls for status updates (`OPEN` to `RESOLVED`), editing, and deletion are planned for future iterations.
and deletion are planned for future iterations.
