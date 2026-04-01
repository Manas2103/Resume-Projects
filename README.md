# RecruiteEz - Full Stack Recruitment Management Platform

A comprehensive, production-grade recruitment management platform built with React.js and Node.js.

## 🚀 Features

### Core Functionality
- **User Authentication**: Secure JWT-based authentication with role-based access control
- **Job Management**: Complete CRUD operations for job postings
- **Application Tracking**: End-to-end application lifecycle management
- **Role-Based Access**: Separate interfaces for Candidates, Recruiters, and Admins

### User Roles
- **Candidates**: Browse jobs, apply, track applications
- **Recruiters**: Post jobs, manage applications, review candidates
- **Admins**: Platform management, user oversight, analytics

### Technical Features
- **Responsive Design**: Mobile-first with TailwindCSS
- **Real-time Updates**: Live application status changes
- **Advanced Search**: Filter jobs by location, skills, experience
- **Secure API**: Rate limiting, input validation, CORS
- **Production Ready**: Logging, error handling, environment configs

## 🛠 Tech Stack

### Frontend
- **React 18** - Modern React with hooks
- **Redux Toolkit** - State management
- **React Router** - Client-side routing
- **TailwindCSS** - Utility-first styling
- **Axios** - HTTP client
- **React Toastify** - Notifications

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **Joi** - Input validation
- **Winston** - Logging

### DevOps & Security
- **Helmet** - Security headers
- **CORS** - Cross-origin resource sharing
- **Rate Limiting** - API protection
- **Environment Variables** - Configuration management

## 📁 Project Structure

```
RecruiteEz/
├── backend/                 # Node.js/Express backend
│   ├── config/             # Configuration files
│   ├── controllers/        # Route controllers
│   ├── middleware/         # Custom middleware
│   ├── models/            # Mongoose models
│   ├── routes/            # API routes
│   ├── utils/             # Utility functions
│   ├── server.js          # Main application
│   ├── package.json       # Backend dependencies
│   └── README.md          # Backend documentation
├── frontend/               # React frontend
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── pages/        # Page components
│   │   ├── features/     # Redux slices
│   │   ├── context/      # React context
│   │   ├── services/     # API services
│   │   ├── App.js        # Main app component
│   │   └── index.js      # Entry point
│   ├── public/           # Static assets
│   ├── package.json      # Frontend dependencies
│   └── README.md         # Frontend documentation
└── README.md             # Project overview
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd RecruiteEz
   ```

2. **Backend Setup**
   ```bash
   cd backend
   npm install
   cp .env .env.local  # Update MongoDB URI and JWT secret
   npm run dev
   ```

3. **Frontend Setup** (in a new terminal)
   ```bash
   cd frontend
   npm install
   npm start
   ```

4. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

## 🔧 Configuration

### Backend Environment Variables
```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/recruitez
JWT_SECRET=your_super_secret_jwt_key
JWT_EXPIRE=7d
FRONTEND_URL=http://localhost:3000
```

### Frontend Environment Variables
```env
REACT_APP_API_URL=http://localhost:5000/api
```

## 📡 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/profile` - Update profile

### Jobs
- `GET /api/jobs` - Get jobs (with pagination/filters)
- `GET /api/jobs/:id` - Get job details
- `POST /api/jobs` - Create job (Recruiter)
- `PUT /api/jobs/:id` - Update job (Recruiter)
- `DELETE /api/jobs/:id` - Delete job (Recruiter)

### Applications
- `POST /api/applications` - Apply for job
- `GET /api/applications/my-applications` - Get user applications
- `PUT /api/applications/:id/status` - Update status (Recruiter)

### Admin (Admin only)
- `GET /api/admin/users` - Get all users
- `GET /api/admin/jobs` - Get all jobs
- `GET /api/admin/stats` - Platform statistics

## 🔒 Security Features

- **Password Hashing**: bcrypt with salt rounds
- **JWT Authentication**: Secure token-based auth
- **Role-Based Access Control**: Different permissions per role
- **Rate Limiting**: Prevents API abuse
- **Input Validation**: Joi schema validation
- **CORS Configuration**: Secure cross-origin requests
- **Security Headers**: Helmet middleware

## 🎨 UI/UX Features

- **Responsive Design**: Works on all device sizes
- **Loading States**: User feedback during async operations
- **Error Handling**: Graceful error messages
- **Toast Notifications**: Real-time feedback
- **Role-Based UI**: Different interfaces per user type

## 📊 Database Schema

### User Model
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  role: ['admin', 'recruiter', 'candidate'],
  profile: {
    avatar: String,
    phone: String,
    skills: [String],
    resume: String
  }
}
```

### Job Model
```javascript
{
  title: String,
  description: String,
  skills: [String],
  salaryRange: { min, max, currency },
  location: String,
  experienceRequired: String,
  recruiterId: ObjectId,
  applicationCount: Number
}
```

### Application Model
```javascript
{
  candidateId: ObjectId,
  jobId: ObjectId,
  resumeLink: String,
  status: ['Applied', 'Shortlisted', 'Rejected', 'Interview', 'Hired'],
  statusHistory: [{ status, changedAt, changedBy, notes }]
}
```

## 🧪 Testing

```bash
# Backend tests
cd backend
npm test

# Frontend tests
cd frontend
npm test
```

## 🚀 Deployment

### Backend Deployment
```bash
cd backend
npm run build
npm start
```

### Frontend Deployment
```bash
cd frontend
npm run build
# Serve build folder with nginx/apache
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make changes
4. Add tests
5. Submit pull request

## 📝 License

This project is licensed under the ISC License.

## 📞 Support

For support, email support@recruitez.com or create an issue in the repository.

---

**Built with ❤️ for modern recruitment management**