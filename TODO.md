# Database Connection Fix Tasks

- [x] Create server/scripts/initDatabase.js to execute schema.sql
- [x] Modify server/server.js to test database connection on startup
- [x] Run initDatabase.js to create database and tables
- [x] Ensure MySQL is running on localhost
- [x] Start the server and verify database connection
- [x] Update lecturer password for testing

# Assignment 2: LUCT Reporting Portal Development

## Database Schema Updates
- [x] Review and update database/schema.sql to include all required tables:
  - Users (with roles: student, lecturer, prl, pl)
  - Courses
  - Classes
  - Reports (lecturer reporting form data)
  - Ratings
  - Feedback
  - Monitoring data
- [x] Ensure foreign keys and relationships are properly defined
- [x] Add indexes for performance

## Backend Development (Node.js)
- [x] Authentication System:
  - [x] Implement login/register for all user types
  - [x] JWT token-based authentication
  - [x] Role-based access control (middleware/auth.js)
- [x] User Management:
  - [x] CRUD operations for users
  - [x] Role assignment and management
- [x] Course Management (PL):
  - [x] Add new courses
  - [x] Assign lecturers to courses/modules
  - [x] View all courses
- [x] Class Management:
  - [x] CRUD operations for classes
  - [x] Link classes to courses and lecturers
- [x] Report Management:
  - [x] Lecturer report submission API (with all required fields)
  - [x] PRL view reports and add feedback
  - [x] PL view reports from PRL
- [x] Monitoring Module:
  - [x] Implement monitoring features for all roles
- [x] Rating System:
  - [x] Rating functionality for all user types
- [x] Feedback System:
  - [x] PRL feedback on reports
- [x] API Endpoints:
  - [x] Ensure all routes are implemented (auth, courses, classes, reports, ratings, feedback, users)
  - [x] Add validation and error handling

## Frontend Development (React + Bootstrap)
- [x] Authentication Pages:
  - [x] Login/Register components
  - [x] Role-based redirection
- [x] Dashboard:
  - [x] Role-specific dashboards
- [x] Lecturer Module:
  - [x] Report Form (with all required fields: Faculty Name, Class Name, Week, Date, Course Name/Code, Lecturer Name, Student counts, Venue, Time, Topic, Learning Outcomes, Recommendations)
  - [x] Classes view
  - [x] Reports view
  - [x] Monitoring page
  - [x] Rating page
- [x] Student Module:
  - [x] Login/Register
  - [x] Monitoring page
  - [x] Rating page
- [x] Principal Lecturer (PRL) Module:
  - [x] Courses view (all courses & lectures under stream)
  - [x] Reports view with feedback addition
  - [x] Monitoring page
  - [x] Rating page
  - [x] Classes view
- [x] Program Leader (PL) Module:
  - [x] Courses management (add, assign modules)
  - [x] Reports view (from PRL)
  - [x] Monitoring page
  - [x] Classes view
  - [x] Lectures view
  - [x] Rating page
- [x] Navigation:
  - [x] Role-based navigation menu
- [x] UI/UX:
  - [x] Responsive design with Bootstrap
  - [x] Consistent styling
  - [x] Footer added to every page

## Extra Credit Features
- [ ] Search Functionality:
  - [ ] Implement search in every module (courses, classes, reports, etc.)
- [ ] Excel Report Generation:
  - [ ] Downloadable reports in Excel format
  - [ ] Integrate Excel generation library (e.g., exceljs)

## Testing and Quality
- [x] Code Quality:
  - [x] Ensure clean, well-documented code
  - [x] Follow best practices
  - [x] Error handling and validation
- [ ] Testing:
  - [ ] Unit tests for backend
  - [ ] Integration tests
  - [ ] Frontend testing
- [x] Security:
  - [x] Input validation
  - [x] SQL injection prevention
  - [x] Secure authentication

## Deployment and Submission
- [x] GitHub Repository:
  - [x] Push complete project to GitHub
  - [x] Ensure proper .gitignore
- [ ] Hosting:
  - [ ] Host the application (e.g., on a cloud platform)
  - [ ] Submit hosting link
- [x] Documentation:
  - [x] README with setup instructions
  - [x] API documentation
  - [x] DEPLOYMENT.md with hosting guide
