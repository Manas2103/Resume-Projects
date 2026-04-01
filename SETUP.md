# RecruiteEz - Setup and Installation Guide

## Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v16 or higher) - [Download](https://nodejs.org/)
- **npm** or **yarn** (usually comes with Node.js)
- **MongoDB** (local or cloud instance)
  - Local: [Download MongoDB Community Edition](https://www.mongodb.com/try/download/community)
  - Cloud: [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)

## Project Structure

```
RecruiteEz/
├── backend/          # Node.js/Express API server
├── frontend/         # React web application
└── README.md         # Project overview
```

## Backend Setup

### 1. Navigate to Backend Directory
```bash
cd backend
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Environment Variables
Create a `.env` file in the `backend` directory with the following variables:

```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/recruitez
JWT_SECRET=your_super_secret_jwt_key_change_in_production
JWT_EXPIRE=7d
FRONTEND_URL=http://localhost:3000
```

**For MongoDB Atlas (Cloud):**
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/recruitez?retryWrites=true&w=majority
```

### 4. Start MongoDB
**Local MongoDB:**
```bash
# macOS with Homebrew
brew services start mongodb-community

# Linux (Ubuntu/Debian)
sudo systemctl start mongod

# Windows (Command Prompt as Admin)
net start MongoDB
```

**Verify MongoDB is running:**
```bash
mongosh  # or mongo
# You should see a connection prompt
```

### 5. Start Backend Server
```bash
# Development mode (with hot reload)
npm run dev

# Or production mode
npm start
```

You should see:
```
Server running on port 5000
MongoDB connected
```

## Frontend Setup

### 1. Navigate to Frontend Directory
```bash
cd frontend
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Environment Variables
Create a `.env` file in the `frontend` directory:

```env
REACT_APP_API_URL=http://localhost:5000/api
```

### 4. Start Frontend Server
```bash
npm start
```

The app will automatically open at `http://localhost:3000`

## Running Both Frontend and Backend

### Option 1: Two Terminal Windows
**Terminal 1 (Backend):**
```bash
cd backend
npm run dev
```

**Terminal 2 (Frontend):**
```bash
cd frontend
npm start
```

### Option 2: Using npm-run-all (Recommended)
Install globally:
```bash
npm install -g npm-run-all
```

From project root, create `package.json`:
```bash
npm init -y
npm install --save-dev npm-run-all
```

Update `package.json` script:
```json
{
  "scripts": {
    "dev": "npm-run-all --parallel dev:backend dev:frontend",
    "dev:backend": "cd backend && npm run dev",
    "dev:frontend": "cd frontend && npm start"
  }
}
```

Run:
```bash
npm run dev
```

## Testing the Application

### 1. Access the Application
Open your browser and navigate to:
```
http://localhost:3000
```

### 2. Create Test Accounts

**Candidate Account:**
- Email: `candidate@example.com`
- Password: `password123`
- Role: Candidate

**Recruiter Account:**
- Email: `recruiter@example.com`
- Password: `password123`
- Role: Recruiter

**Register a new account:** Click "Register" button and select your role

### 3. Test Features

**As a Candidate:**
1. Login with candidate account
2. Go to "Jobs" page
3. Browse and search jobs
4. Click "View Details" on any job
5. Click "Apply for this Job"
6. Submit your resume link

**As a Recruiter:**
1. Login with recruiter account
2. Go to "Recruiter Panel"
3. Click "Post New Job"
4. Fill in job details
5. Click "View Applications" on any job
6. Review and manage applications

**As Admin:**
1. Login with admin account
2. Go to "Admin Panel"
3. View platform management options

## API Documentation

### Authentication Endpoints
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user profile
- `PUT /api/auth/profile` - Update user profile

### Job Endpoints
- `GET /api/jobs` - Get all jobs with pagination
- `GET /api/jobs/:id` - Get job details
- `POST /api/jobs` - Create job (Recruiter only)
- `PUT /api/jobs/:id` - Update job (Recruiter only)
- `DELETE /api/jobs/:id` - Delete job (Recruiter only)

### Application Endpoints
- `POST /api/applications` - Apply for job (Candidate only)
- `GET /api/applications/my-applications` - Get user's applications
- `PUT /api/applications/:id/status` - Update application status (Recruiter only)
- `DELETE /api/applications/:id` - Withdraw application (Candidate only)

## Troubleshooting

### Port Already in Use
If port 3000 or 5000 is already in use:

**Backend (Change port in .env):**
```env
PORT=5001
```

**Frontend (Change port via CLI):**
```bash
PORT=3001 npm start
```

### MongoDB Connection Error
```
MongooseError: Cannot connect to MongoDB
```

**Solutions:**
1. Verify MongoDB is running: `mongosh`
2. Check MONGODB_URI in .env
3. Ensure network access (if using Atlas)

### CORS Error
```
Access to XMLHttpRequest blocked by CORS policy
```

**Solution:**
- Verify `FRONTEND_URL` in backend `.env` matches your frontend URL
- Restart backend server

### dependencies Missing
```bash
# Clear npm cache
npm cache clean --force

# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

### Port 3000 Keeps Reloading
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9

# Restart frontend
npm start
```

## Development Tips

### VS Code Extensions (Recommended)
- ES7+ React/Redux/React-Native snippets
- Prettier - Code formatter
- Thunder Client (for API testing)
- MongoDB for VS Code

### Environment Variable Tips
- Never commit `.env` files to version control
- Use `.env.example` as template
- Different values for dev/production/testing

### Database Management
**View Collections:**
```bash
mongosh
use recruitez
db.getCollectionNames()
db.users.find()
```

**Reset Database:**
```bash
mongosh
use recruitez
db.dropDatabase()
```

## Production Deployment

### Backend Deployment (Heroku Example)
```bash
# Install Heroku CLI
brew install heroku/brew/heroku

# Login to Heroku
heroku login

# Create app
heroku create recruitez-backend

# Set environment variables
heroku config:set \
  NODE_ENV=production \
  MONGODB_URI=<your-mongodb-atlas-uri> \
  JWT_SECRET=<your-secret-key>

# Deploy
git push heroku main
```

### Frontend Deployment (Vercel Example)
```bash
npm install -g vercel
vercel
```

## Common Issues & Solutions

| Issue | Solution |
|-------|----------|
| `index.html not found` | Run `npm install` in frontend directory |
| `Cannot find module` | Delete `node_modules` and run `npm install` |
| `EADDRINUSE` | Kill process using the port |
| `MongoDB connection timeout` | Check network connectivity and credentials |
| `CORS error` | Verify FRONTEND_URL in backend .env |
| `JWT token expired` | Log out and log back in |

## Support & Documentation

- **Backend README**: `backend/README.md`
- **Frontend README**: `frontend/README.md`
- **API Documentation**: See API Endpoints section above

## Next Steps

1. ✅ Install dependencies for both frontend and backend
2. ✅ Set up MongoDB local or Atlas
3. ✅ Configure environment variables (.env files)
4. ✅ Start backend server
5. ✅ Start frontend server
6. ✅ Register test accounts
7. ✅ Test all features

Happy recruiting! 🚀