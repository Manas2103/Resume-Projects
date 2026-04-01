# RecruiteEz Backend

A production-grade Node.js/Express backend for the RecruiteEz recruitment management platform.

## Features

- **Authentication & Authorization**: JWT-based authentication with role-based access control (Admin, Recruiter, Candidate)
- **Job Management**: CRUD operations for job postings with advanced filtering and search
- **Application Tracking**: Complete application lifecycle management
- **Admin Panel**: Comprehensive admin functions for platform management
- **Security**: Password hashing, rate limiting, CORS, helmet security headers
- **Validation**: Input validation using Joi
- **Logging**: Structured logging with Winston
- **Error Handling**: Centralized error handling middleware

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (JSON Web Tokens)
- **Password Hashing**: bcryptjs
- **Validation**: Joi
- **Security**: Helmet, CORS, Express Rate Limit
- **Logging**: Winston

## Project Structure

```
backend/
├── config/          # Configuration files
├── controllers/     # Route controllers
├── middleware/      # Custom middleware
├── models/         # Mongoose models
├── routes/         # API routes
├── utils/          # Utility functions
├── server.js       # Main application file
├── .env           # Environment variables
└── package.json   # Dependencies and scripts
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/profile` - Update user profile

### Jobs
- `GET /api/jobs` - Get all jobs (with pagination/filtering)
- `GET /api/jobs/:id` - Get single job
- `POST /api/jobs` - Create job (Recruiter only)
- `PUT /api/jobs/:id` - Update job (Recruiter only)
- `DELETE /api/jobs/:id` - Delete job (Recruiter only)
- `GET /api/jobs/recruiter/my-jobs` - Get recruiter's jobs
- `GET /api/jobs/:id/applications` - Get job applications (Recruiter only)

### Applications
- `POST /api/applications` - Apply for job (Candidate only)
- `GET /api/applications/my-applications` - Get user's applications
- `GET /api/applications/:id` - Get single application
- `PUT /api/applications/:id/status` - Update application status (Recruiter only)
- `DELETE /api/applications/:id` - Withdraw application (Candidate only)

### Admin
- `GET /api/admin/users` - Get all users
- `GET /api/admin/users/:id` - Get single user
- `PUT /api/admin/users/:id` - Update user
- `PUT /api/admin/users/:id/deactivate` - Deactivate user
- `DELETE /api/admin/users/:id` - Delete user
- `GET /api/admin/jobs` - Get all jobs
- `DELETE /api/admin/jobs/:id` - Delete job
- `GET /api/admin/stats` - Get platform statistics

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd recruitez/backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   - Copy `.env` file and update the values:
   ```bash
   cp .env .env.local
   ```
   - Update MongoDB URI and JWT secret

4. **Start MongoDB**
   Make sure MongoDB is running on your system.

5. **Run the application**
   ```bash
   # Development mode
   npm run dev

   # Production mode
   npm start
   ```

The server will start on `http://localhost:5000`

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `NODE_ENV` | Environment mode | development |
| `PORT` | Server port | 5000 |
| `MONGODB_URI` | MongoDB connection string | mongodb://localhost:27017/recruitez |
| `JWT_SECRET` | JWT signing secret | - |
| `JWT_EXPIRE` | JWT expiration time | 7d |
| `FRONTEND_URL` | Frontend URL for CORS | http://localhost:3000 |

## Database Models

### User
- Personal information (name, email, password)
- Role (admin, recruiter, candidate)
- Profile information
- Account status

### Job
- Job details (title, description, skills, salary, location)
- Recruiter information
- Application tracking
- Status management

### Application
- Candidate and job references
- Resume and cover letter
- Status tracking with history
- Application metadata

## Security Features

- **Password Hashing**: bcryptjs with salt rounds
- **JWT Authentication**: Secure token-based authentication
- **Role-based Access Control**: Different permissions for different user roles
- **Rate Limiting**: Prevents abuse with request limits
- **CORS**: Configured for cross-origin requests
- **Helmet**: Security headers
- **Input Validation**: Comprehensive validation using Joi
- **Error Handling**: Prevents information leakage

## Development

### Available Scripts

- `npm start` - Start the production server
- `npm run dev` - Start the development server with nodemon
- `npm test` - Run tests

### Code Quality

- Modular architecture
- Consistent error handling
- Input validation
- Security best practices
- Comprehensive logging

## API Response Format

All API responses follow a consistent format:

```json
{
  "success": true|false,
  "message": "Response message",
  "data": { ... } | [ ... ],
  "error": "Error details" // only on error
}
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the ISC License.