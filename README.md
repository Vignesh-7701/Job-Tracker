# JobTracker

JobTracker is a comprehensive application designed to help users organize and track their job applications. It features a robust backend for data management and a modern frontend for an intuitive user experience.

## Tech Stack

- **Frontend**: Angular 19, Chart.js, TailwindCSS (if applicable)
- **Backend**: Node.js, Express.js
- **Database**: SQLite (via Sequelize)
- **Authentication**: JWT, bcryptjs

## Features

## Features

- **Job Management**
  Easily add new job applications with details like company name, position, and date applied. Update existing applications as you progress through the hiring process or delete them if they are no longer relevant. Keep all your opportunities organized in one central place.

- **Status Tracking**
  Monitor the current status of each application, such as "Applied," "Interviewing," "Offer," or "Rejected." Visual indicators help you quickly identify which applications need attention. This ensures you never lose track of where you stand with a potential employer.

- **Notes & Timeline**
  Add personal notes to each job application to remember key details, interview feedback, or follow-up reminders. The timeline view provides a chronological history of all your interactions and status changes, giving you a complete picture of your journey.

- **PDF Generation**
  Generate professional PDF reports of your job applications with a single click. This feature allows you to export your data for offline viewing, sharing with mentors, or keeping a hard copy record of your job search progress.

- **Analytics**
  Gain insights into your job search strategy with visual charts and graphs. View the distribution of your applications by status to understand your success rate and identify areas for improvement. Data-driven insights help you optimize your approach.

- **Authentication**
  Securely register and log in to your personal account to keep your data private. The application uses industry-standard encryption and token-based authentication (JWT) to ensure that only you can access and manage your job application history.

## Prerequisites

Ensure you have the following installed:
- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- [npm](https://www.npmjs.com/)
- [Angular CLI](https://angular.dev/tools/cli) (`npm install -g @angular/cli`)

## Setup Instructions

### Backend

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the server:
   ```bash
   npm start
   ```
   The backend server will run on `http://localhost:3000` (default).

### Frontend

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   ng serve
   ```
4. Open your browser and navigate to `http://localhost:4200/`.

## Project Structure

- **backend/**: Contains the Node.js/Express server, API routes, models, and database configuration.
- **frontend/**: Contains the Angular application, components, services, and styles.

## System Architecture (Class Diagram)

```mermaid
classDiagram
    class JobController {
        +getJobs(req, res)
        +createJob(req, res)
        +updateJob(req, res)
        +deleteJob(req, res)
    }

    class JobService {
        +getAllJobs(userId)
        +createJob(jobData, userId)
        +updateJob(id, userId, updateData)
        +deleteJob(id, userId)
    }

    class AuthController {
        +register(req, res)
        +login(req, res)
        +uploadResume(req, res)
    }

    class AuthService {
        +register(username, email, password)
        +login(identifier, password)
        +uploadResume(userId, filePath)
        -generateToken(userId)
    }

    class NoteController {
        +getNotes(req, res)
        +createNote(req, res)
    }

    class NoteService {
        +getNotes(jobId, userId)
        +createNote(jobId, userId, content, type)
    }

    class JobApplication {
        +id: Integer
        +company: String
        +position: String
        +status: String
        +notes: String
        +dateApplied: Date
        +userId: Integer
    }

    class User {
        +id: Integer
        +username: String
        +email: String
        +password: String
        +resume: String
    }

    class JobNote {
        +id: Integer
        +content: String
        +type: String
        +jobId: Integer
    }

    JobController --> JobService
    JobService --> JobApplication
    JobService --> JobNote : Creates Status Change Note
    AuthController --> AuthService
    AuthService --> User
    NoteController --> NoteService
    NoteService --> JobNote
    NoteService --> JobApplication : Verifies Ownership
```

## License

This project is licensed under the ISC License.
