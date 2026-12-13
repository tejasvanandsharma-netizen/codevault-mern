# CodeVault — Developer Snippet & Bug-Fix Manager (MERN Stack)

**Author:** Tejasv Anand Sharma  
**Role Applied:** Software Developer Intern — Frigga Cloud Labs  

---

## 1. Project Overview
**CodeVault** is a full-stack developer productivity web application built with the **MERN stack (MongoDB, Express.js, React.js, Node.js)**. It enables developers to store, organize, search, filter, favorite, and one-click copy reusable code snippets, terminal commands, and bug-fix solutions.

### Key Features
- **Full CRUD Operations:** Create, view, favorite/pin, and delete code snippets persisted in MongoDB Atlas.
- **Multi-Criteria Search & Filtering:** Real-time search across snippet titles and tags, combined with programming language filters (`JavaScript`, `Python`, `SQL`, `Bash`, `Other`) and a `Favorites Only` toggle.
- **One-Click Clipboard Copy:** Instant code copying with visual feedback (`Copied!`).
- **Live Dashboard Stats:** Dynamically displays total saved snippets and favorite counts.
- **Input Validation & Security:** Protects search queries against regex injection (`escapeRegex`), validates MongoDB `ObjectId` parameters (`400 Bad Request` on invalid IDs), enforces field length caps, and prevents empty submissions.

---

## 2. Tech Stack & Architecture
- **Frontend:** React.js (Vite), Axios, Custom Dark-Mode CSS
- **Backend:** Node.js, Express.js, Mongoose ODM, CORS, Dotenv
- **Database:** MongoDB Atlas (Cloud M0 Cluster)
- **AI Development Tool:** CodeZero (`frigga.code0`) VS Code Extension

### Folder Structure
```text
codevault-mern/
├── backend/
│   ├── config/
│   │   └── db.js               # MongoDB Atlas connection logic
│   ├── models/
│   │   └── Snippet.js          # Mongoose schema & field validation
│   ├── routes/
│   │   └── snippetRoutes.js    # RESTful CRUD, sanitized search & filter endpoints
│   ├── .env.example            # Environment variable template
│   ├── package.json
│   └── server.js               # Express app initialization & middleware
├── frontend/
│   ├── src/
│   │   ├── App.jsx             # Main React UI, state management & API integration
│   │   ├── App.css             # Responsive dark-theme styling
│   │   └── main.jsx            # React DOM entry point
│   ├── index.html
│   └── package.json
├── screenshots/                # UI verification & CodeZero extension screenshots
├── .gitignore
└── README.md
```

---

## 3. Setup & Local Installation Instructions

### Prerequisites
- Node.js (v18+ recommended)
- MongoDB Atlas connection string

### Step 1: Clone the Repository
```bash
git clone https://github.com
cd codevault-mern
```

### Step 2: Backend Setup
```bash
cd backend
npm install
```
Create a `.env` file inside `backend/`:
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string_here
```
Start the backend server:
```bash
node server.js
```
*(Backend runs on `http://localhost:5000`)*

### Step 3: Frontend Setup
Open a second terminal:
```bash
cd frontend
npm install
npm run dev
```
*(Frontend runs on `http://localhost:5173`)*

---

## 4. API Endpoints Reference

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/snippets` | Fetch all snippets (supports `?search=`, `?language=`, `?favorite=true`) |
| `POST` | `/api/snippets` | Create a new snippet with field length & enum validation |
| `PATCH` | `/api/snippets/:id/favorite` | Toggle favorite/pin status (with 24-hex `ObjectId` format check) |
| `DELETE` | `/api/snippets/:id` | Delete a snippet by ID (with 24-hex `ObjectId` format check) |

---

## 5. AI Tool Usage — CodeZero (`frigga.code0`) Documentation
During development, the **CodeZero AI IDE (`frigga.code0`)** extension was actively used inside VS Code for codebase review, security hardening, and test generation:

1. **Backend Search & Security Hardening (`screenshots/code0-task1-api-review.png`, `code0-task1-code-edit.png`):** Analyzed `backend/routes/snippetRoutes.js` with CodeZero and implemented `escapeRegex()` to prevent ReDoS/regex injection along with 24-hex `ObjectId` validation for `PATCH` and `DELETE` endpoints.
2. **Independent Bug Catch & Fix:** During manual review of CodeZero's generated route update, identified and fixed two edge-case bugs: (a) `query.isFavorite = false` hiding starred items when the "Favorites Only" filter was unchecked, and (b) a potential null-reference error on `description.length` when optional descriptions are omitted.
3. **Mongoose Schema & Index Analysis (`screenshots/code0-task2-schema.png`):** Used CodeZero to review `backend/models/Snippet.js` and evaluate compound/text indexing strategies on `language`, `tags`, and `title`.
4. **Frontend State & API Synchronization (`screenshots/code0-task3-frontend.png`):** Analyzed `frontend/src/App.jsx` `useEffect` filter dependencies and error-handling flow via CodeZero.
5. **Edge-Case API Test Generation (`screenshots/code0-task4-tests.png`):** Generated `curl` test cases for valid payloads, missing required fields (`400 Bad Request`), and invalid language enums.

---

## 6. Verification & Testing Performed
- **CRUD & MongoDB Persistence:** Added JavaScript, Python, and SQL snippets and verified persistence across full page reloads.
- **Search, Language & Favorite Filters:** Tested keyword search (`fastapi`), regex literal safety (`.*`), language filtering (`SQL`), and `Favorites Only` toggle.
- **Validation & Clipboard:** Verified one-click copy feedback and `400 Bad Request` error handling for empty inputs.

---

## 7. Known Limitations & Future Improvements
- **User Authentication:** Currently operates as a single-user workspace; future roadmap includes JWT authentication for multi-user private vaults.
- **Syntax Highlighting:** Integrate `Prism.js` for language-aware syntax coloring.
- **Pagination:** Add server-side pagination (`page` & `limit`) for large snippet collections.

---

## 8. Screenshots
All application UI screenshots and CodeZero extension verification proofs are stored in the [`screenshots/`](./screenshots) directory.
