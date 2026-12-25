# JobTrack – Job Application Tracker

## 1. Project Overview

JobTrack is a MERN stack web application designed to help job seekers organize and manage their job applications in one place.

It provides a centralized dashboard for tracking applications, saved jobs,
profile details and recommendations based on the user's dashboard history.

## 2. Features

- **Dashboard:** View job application statistics.
- **Add Applications:** Record company name, job role, location, job type, status and notes.
- **View Applications:** Display all saved applications.
- **Edit Applications:** Update application details.
- **Delete Applications:** Remove unwanted application records.
- **Search:** Search applications by company, job role or location.
- **Status Filtering:** Filter applications by Applied, Interview, Selected or Rejected.
- **Validation:** Prevent empty required fields and duplicate company-role combinations.
- **Authentication:** Register and log in with a personal account.
- **Career Insights:** Analyze dashboard applications for status rates,
  common roles, locations and job types.
- **Profile:** Keep account details and career preferences in one profile.
- **Profile Suggestions:** Choose education, degree, branch, college,
  graduation year, skills and preferred roles from useful suggestions while
  still allowing custom values.
- **Multiple Technical Skills:** Enter skills in comma-separated format or
  click quick skill suggestions to build a list.
- **Detailed Education Options:** Degree and branch suggestions adapt to the
  selected education, with expanded engineering, arts, science, commerce and
  management catalogs. Selecting Other opens a field for custom details.
- **Custom Companies:** Type any company name in Add Application while keeping
  commonly used company suggestions available.
- **Database Integration:** Store application details in MongoDB Atlas.

## 3. Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| Node.js | JavaScript runtime |
| Express.js | Backend API development |
| MongoDB Atlas | Cloud database |
| Mongoose | MongoDB object modeling |
| Axios | API communication |
| CSS | User interface styling |
| Git and GitHub | Version control |

## 4. Application Architecture

JobTrack follows a client-server architecture.

**Frontend (React.js)**
- Provides the dashboard and application management interface.
- Handles user input, search and filtering.
- Communicates with backend APIs using Axios.

**Backend (Node.js and Express.js)**
- Provides REST API endpoints.
- Handles CRUD operations.
- Validates incoming data.
- Communicates with MongoDB using Mongoose.

**Database (MongoDB Atlas)**
- Stores job application records.
- Maintains application details and timestamps.

### Project Structure

```text
JobTrack/
│
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── models/
│   │   └── Application.js
│   ├── routes/
│   │   └── applicationRoutes.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── ...
│   └── package.json
│
├── .gitignore
└── README.md
```

## 5. Installation and Setup

### Prerequisites

- Node.js and npm
- Git
- MongoDB Atlas account
- Visual Studio Code

### Step 1: Clone the repository

```bash
git clone https://github.com/monishamalar/JobTrack.git
cd JobTrack
```

### Step 2: Setup the backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder.

Add your own MongoDB connection string:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Do not share or upload your actual `.env` file.

Start the backend:

```bash
npm run dev
```

For an existing database created by an earlier version, remove the legacy
application index and assign ownerless applications to your account:

```bash
npm run migrate -- you@example.com
```

The backend runs at:

`http://localhost:5000`

### Step 3: Setup the frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed in the terminal, usually:

`http://localhost:5173`

## 6. API Endpoints

Base URL: `http://localhost:5000/api/applications`

| Method | Endpoint | Description |
|---|---|---|
| GET | / | Retrieve all applications |
| POST | / | Add a new application |
| PUT | /:id | Update an application |
| DELETE | /:id | Delete an application |

## 7. Testing

The application was tested using Thunder Client and the React frontend.

The following operations were verified:

- Creating and retrieving applications.
- Updating existing application records.
- Deleting application records.
- Searching and filtering applications.
- Validating mandatory fields.
- Preventing duplicate applications.
- Handling invalid application IDs.
- Verifying MongoDB database operations.

## 8. Screenshots

Add screenshots of your actual working application in this section.

Suggested screenshots:

1. Dashboard displaying application statistics.
2. Add Application form.
3. Applications table.
4. Search and status filtering.
5. Edit Application form.

Example:

```markdown
![JobTrack Dashboard](screenshots/dashboard.png)

![Add Application](screenshots/add-application.png)
```

## 9. AI Development Experience – Code0

Code0 VS Code Extension was used as an AI-assisted development tool during the development process.

The following activities should document the actual tasks performed using Code0:

1. **Project Understanding:** Document how Code0 helped understand the existing project structure and application requirements.
2. **Frontend Development:** Document assistance with React components and frontend functionality.
3. **Backend Development:** Document assistance with Express API development and MongoDB integration.
4. **Debugging:** Document any errors investigated with Code0 and how they were resolved.
5. **Testing and Refactoring:** Document assistance with reviewing code, improving readability or testing application workflows.

For each activity, explain what Code0 suggested, what you independently verified and the final outcome.

Only include activities actually performed using Code0.

## 10. Known Limitations

- The application currently runs locally and requires the backend and frontend development servers.
- Users need a valid MongoDB Atlas connection to store application data.
- Career Insights become more useful as applications are added to the dashboard.

## 11. Future Enhancements

- Email and interview reminders.
- Resume management.
- Application analytics and reporting.
- Deployment to cloud hosting platforms.

## 12. Author

**Monisha P**

GitHub: https://github.com/monishamalar

Project Repository: https://github.com/monishamalar/JobTrack

---

Developed as part of a practical MERN stack software development assessment.

## Project Demo

Watch the JobTrack application demonstration:
https://drive.google.com/file/d/1PpG8PppEfTgNBa4ucVk2QDMn_gtSLT3E/view?usp=sharing