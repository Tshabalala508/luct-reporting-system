# LUCT Reporting Portal

A comprehensive web application for managing lecturer reporting, student ratings, and feedback within the LUCT (LUCT University) system. This portal supports multiple user roles including students, lecturers, Principal Lecturers (PRL), and Program Leaders (PL).

## Features

### User Roles & Permissions
- **Students**: Can view monitoring data and submit ratings for classes
- **Lecturers**: Can submit weekly reports, view their classes and reports
- **Principal Lecturers (PRL)**: Can view reports from lecturers in their stream, add feedback, and monitor performance
- **Program Leaders (PL)**: Can manage courses, view all reports, and oversee the entire system

### Core Functionality
- **Authentication**: Secure JWT-based login system with role-based access control
- **Report Management**: Lecturers submit detailed weekly reports with class information, attendance, and learning outcomes
- **Rating System**: Students can rate classes and lecturers
- **Feedback System**: PRLs can provide feedback on lecturer reports
- **Monitoring Dashboard**: Real-time monitoring of reports, ratings, and feedback by faculty
- **Course & Class Management**: PLs can manage courses and assign lecturers

## Technology Stack

### Backend
- **Node.js** with Express.js
- **MySQL** database
- **JWT** for authentication
- **bcrypt** for password hashing

### Frontend
- **React** with Vite
- **Bootstrap** for responsive UI
- **Axios** for API calls

## Prerequisites

- Node.js (v16 or higher)
- MySQL Server
- npm or yarn

## Installation & Setup

### 1. Clone the Repository
```bash
git clone <repository-url>
cd luct-reporting-portal
```

### 2. Backend Setup

#### Install Dependencies
```bash
cd server
npm install
```

#### Database Configuration
1. Ensure MySQL is running on your system
2. Create a database named `luct_portal`
3. Update database credentials in `server/config/database.js` if needed

#### Initialize Database
```bash
node scripts/initDatabase.js
```

#### Update Default Passwords (Optional)
```bash
node scripts/updatePassword.js
```

#### Start Backend Server
```bash
npm start
```
The server will run on `http://localhost:5000`

### 3. Frontend Setup

#### Install Dependencies
```bash
cd client
npm install
```

#### Start Development Server
```bash
npm run dev
```
The client will run on `http://localhost:3003`

## Default Users

After running the database initialization, the following default users are available:

### Students
- Email: student1@luct.edu, Password: student123
- Email: student2@luct.edu, Password: student123

### Lecturers
- Email: lecturer1@luct.edu, Password: lecturer123
- Email: lecturer2@luct.edu, Password: lecturer123

### Principal Lecturers (PRL)
- Email: prl1@luct.edu, Password: prl123

### Program Leaders (PL)
- Email: pl1@luct.edu, Password: pl123

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration

### Users
- `GET /api/users` - Get all users (PL only)
- `POST /api/users` - Create new user (PL only)
- `PUT /api/users/:id` - Update user (PL only)
- `DELETE /api/users/:id` - Delete user (PL only)

### Courses
- `GET /api/courses` - Get all courses
- `POST /api/courses` - Create new course (PL only)
- `PUT /api/courses/:id` - Update course (PL only)
- `DELETE /api/courses/:id` - Delete course (PL only)

### Classes
- `GET /api/classes` - Get all classes
- `GET /api/classes/lecturer/:lecturerId` - Get classes by lecturer
- `POST /api/classes` - Create new class (PL only)
- `PUT /api/classes/:id` - Update class (PL only)
- `DELETE /api/classes/:id` - Delete class (PL only)

### Reports
- `GET /api/reports` - Get all reports
- `GET /api/reports/lecturer/:lecturerId` - Get reports by lecturer
- `GET /api/reports/faculty/:faculty` - Get reports by faculty
- `POST /api/reports` - Create new report (Lecturer only)
- `PUT /api/reports/:id` - Update report (Lecturer only)
- `DELETE /api/reports/:id` - Delete report (Lecturer only)

### Ratings
- `GET /api/ratings` - Get all ratings
- `GET /api/ratings/student/:studentId` - Get ratings by student
- `GET /api/ratings/lecturer/:lecturerId` - Get ratings by lecturer
- `GET /api/ratings/faculty/:faculty` - Get ratings by faculty
- `POST /api/ratings` - Create new rating (Student only)
- `PUT /api/ratings/:id` - Update rating (Student only)
- `DELETE /api/ratings/:id` - Delete rating (Student only)

### Feedback
- `GET /api/feedback` - Get all feedback
- `GET /api/feedback/report/:reportId` - Get feedback by report
- `GET /api/feedback/prl/:prlId` - Get feedback by PRL
- `GET /api/feedback/faculty/:faculty` - Get feedback by faculty
- `POST /api/feedback` - Create new feedback (PRL only)
- `PUT /api/feedback/:id` - Update feedback (PRL only)
- `DELETE /api/feedback/:id` - Delete feedback (PRL only)

## Project Structure

```
luct-reporting-portal/
├── client/                 # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── styles/         # CSS styles
│   │   └── main.jsx        # App entry point
│   └── package.json
├── server/                 # Node.js backend
│   ├── config/             # Database configuration
│   ├── controllers/        # Route controllers
│   ├── middleware/         # Authentication middleware
│   ├── models/             # Database models
│   ├── routes/             # API routes
│   ├── scripts/            # Database setup scripts
│   └── server.js           # Server entry point
├── database/               # Database schema
└── README.md
```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support, email support@luct.edu or create an issue in the repository.
