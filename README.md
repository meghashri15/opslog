# OpsLog – Incident and Bug Tracking System

OpsLog is a MERN stack web application designed to help users record, track, manage, and resolve software incidents and bugs through a centralized dashboard.

It provides an organized way to monitor incidents, track their status, manage severity levels, and maintain resolution notes.

---

## 1. Problem Statement

Software development teams frequently encounter bugs, application failures, and service-related incidents. Without a centralized tracking system, it can become difficult to monitor reported issues, understand their current status, prioritize problems, and maintain a record of resolutions.

OpsLog addresses this problem by providing a centralized incident management platform where authenticated users can create, view, update, filter, and delete incidents.

---

## 2. Key Features

### Authentication and User Management

- User registration and login.
- Password hashing using bcrypt.
- JWT-based authentication.
- Protected routes for authenticated users.
- User-specific incident management.

### Incident Management

- Create new incidents with title, description, service, and severity.
- View a list of reported incidents.
- View individual incident details.
- Update incident status.
- Add resolution notes when resolving incidents.
- Delete incidents.
- Maintain incident status history.

### Dashboard

- Display total incidents.
- Display Open, Investigating, and Resolved incident counts.
- Navigate directly to incidents based on their status.
- View service health indicators based on logged incidents.

### Search and Filtering

- Search incidents by title or service.
- Filter incidents by status.
- Filter incidents by severity.
- Filter incidents by service.

### Theme Customization

- Light theme.
- Dark theme.
- System theme preference.

---

## 3. Technology Stack

| Layer             | Technologies          |
| ----------------- | --------------------- |
| Frontend          | React.js, JavaScript  |
| Build Tool        | Vite                  |
| Styling           | Tailwind CSS          |
| Routing           | React Router          |
| Backend           | Node.js, Express.js   |
| Database          | MongoDB Atlas         |
| ODM               | Mongoose              |
| Authentication    | JSON Web Tokens (JWT) |
| Password Hashing  | bcryptjs              |
| API Communication | Fetch API             |
| Development Tool  | VS Code               |

---

## 4. Application Architecture

OpsLog follows a client-server architecture.

The React frontend communicates with the Express backend through REST API endpoints. The backend processes requests, performs authentication and validation, and interacts with MongoDB through Mongoose.

### Architecture Overview

```text
                  USER
                   |
                   v
          REACT FRONTEND
             (Vite)
                   |
             REST API
                   |
                   v
          NODE.JS + EXPRESS
                   |
          -------------------
          |        |        |
          v        v        v
       Routes  Middleware  Controllers
          |        |        |
          -------------------
                   |
                   v
               MONGOOSE
                   |
                   v
             MONGODB ATLAS
```

### Main Components

**Frontend**

- Provides the user interface.
- Handles authentication state and protected navigation.
- Displays dashboard statistics and incident information.
- Sends API requests to the backend.

**Backend**

- Handles HTTP requests through Express.
- Provides authentication and incident management APIs.
- Validates incoming data.
- Enforces user ownership of incidents.
- Handles application errors.

**Database**

- MongoDB Atlas stores user and incident information.
- Mongoose provides database models and schema validation.

---

## 5. Project Structure

```text
opslog/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   ├── server.js
│   ├── app.js
│   ├── package.json
│   └── .env.example
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── context/
│   │   └── ...
│   ├── public/
│   ├── package.json
│   └── vite.config.js
│
├── docs/
│   ├── CODE0_USAGE.md
│   └── screenshots/
│
├── .gitignore
└── README.md
```

---

## 6. Installation and Setup

Follow these steps to run OpsLog locally.

### Prerequisites

Make sure the following are installed:

- Node.js
- npm
- Git
- MongoDB Atlas account

### Step 1: Clone the Repository

```bash
git clone https://github.com/meghashri15/opslog.git
```

Navigate into the project directory:

```bash
cd opslog
```

### Step 2: Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Install the dependencies:

```bash
npm install
```

Create a `.env` file inside the `backend` directory using `.env.example` as a reference.

Configure the required environment variables as explained below.

### Step 3: Configure MongoDB Atlas

1. Create a MongoDB Atlas account.
2. Create a database cluster.
3. Create a database user with the required permissions.
4. Configure Network Access to allow connections from your development machine.
5. Copy your MongoDB connection string.
6. Add the connection string to the `MONGO_URI` variable in your backend `.env` file.

Never commit your actual `.env` file or expose database credentials.

### Step 4: Frontend Setup

Open a second terminal from the project root.

Navigate to the frontend directory:

```bash
cd frontend
```

Install the dependencies:

```bash
npm install
```

---

## 7. Environment Variables

Create `backend/.env` and configure the following variables:

| Variable         | Description                           |
| ---------------- | ------------------------------------- |
| `PORT`           | Port on which the backend server runs |
| `MONGO_URI`      | MongoDB Atlas connection string       |
| `JWT_SECRET`     | Secret key used for signing JWTs      |
| `JWT_EXPIRES_IN` | JWT token expiration duration         |
| `NODE_ENV`       | Application environment               |

Example configuration:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_secret_key
JWT_EXPIRES_IN=7d
NODE_ENV=development
```

Replace the placeholder values with your own configuration.

**Important:** Do not upload `.env` to GitHub. The repository includes `.env.example` as a reference for configuring the application.

---

## 8. Running the Application

Both the frontend and backend must be running simultaneously.

### Start the Backend

From the `backend` directory:

```bash
npm run dev
```

The backend runs on:

```text
http://localhost:5000
```

### Start the Frontend

From the `frontend` directory, open another terminal:

```bash
npm run dev
```

The frontend runs on:

```text
http://localhost:5173
```

Open the frontend URL in your browser:

[**http://localhost:5173**](http://localhost:5173)

Register an account or log in to start using OpsLog.

---
## 9. Deployment Status

OpsLog has not been deployed to a public hosting platform. The application is currently configured to run locally on a development machine.

To access the application, start both the frontend and backend by following the setup and running instructions above.

- **Frontend:** `http://localhost:5173`
- **Backend:** `http://localhost:5000`
- **Database:** MongoDB Atlas

There is currently no publicly hosted live demo. The source code and instructions to run the application locally are available in this repository.

---

## 10. Testing and Validation

The application was tested locally to verify its main workflows.

The following operations were manually tested:

| Test Case              | Expected Result                                            |
| ---------------------- | ---------------------------------------------------------- |
| User registration      | A new user account is created                              |
| User login             | User is authenticated successfully                         |
| Protected routes       | Unauthenticated users cannot access protected pages        |
| Incident creation      | A new incident is stored in MongoDB                        |
| Incident listing       | User's incidents are displayed                             |
| Incident details       | Individual incident information is displayed               |
| Incident status update | Incident status is updated                                 |
| Resolution note        | Resolution requires a note of at least 10 characters       |
| Incident deletion      | Selected incident is deleted                               |
| Search                 | Incidents can be searched by title or service              |
| Filtering              | Incidents can be filtered by status, severity, and service |
| Dashboard statistics   | Incident counts are displayed                              |
| Theme selection        | Light, Dark, and System themes are available               |
| Logout                 | User session is cleared on the frontend                    |

The frontend also provides the following scripts:

```bash
npm run dev
npm run build
npm run lint
npm run preview
```

These commands are available in the frontend package configuration.

---

## 11. Known Limitations

- Service health indicators are calculated from incidents recorded in OpsLog. They do not represent real-time infrastructure monitoring.
- The application currently uses JWT-based authentication without a token refresh mechanism.
- Logging out clears the authentication token on the frontend; it does not revoke an already-issued JWT on the backend.
- The application does not currently include real-time notifications.
- Dashboard statistics are based on the incidents available to the authenticated user.
- Incident editing currently focuses on status updates rather than providing a complete edit form for every incident field.

---

## 12. Future Improvements

Potential improvements include:

- Implementing token refresh and server-side token revocation.
- Adding rate limiting to authentication endpoints.
- Introducing real-time incident notifications.
- Adding incident assignment to team members.
- Implementing role-based access control.
- Adding advanced analytics and reporting.
- Introducing automated backend and frontend tests.
- Supporting complete incident editing.

---

## 13. Author

**Megha Shri**

GitHub: [@meghashri15](https://github.com/meghashri15)

Project Repository: [OpsLog](https://github.com/meghashri15/opslog)
