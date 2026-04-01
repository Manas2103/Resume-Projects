# RecruiteEz Frontend

A modern React frontend for the RecruiteEz recruitment management platform.

## Features

- **Responsive Design**: Mobile-first design with TailwindCSS
- **Authentication**: JWT-based authentication with role-based UI
- **Job Management**: Browse, search, and filter job listings
- **Application Tracking**: Apply for jobs and track application status
- **Recruiter Panel**: Manage job postings and review applications
- **Admin Panel**: Platform administration (placeholder)
- **State Management**: Redux Toolkit for global state
- **API Integration**: Axios for HTTP requests
- **Notifications**: Toast notifications for user feedback

## Tech Stack

- **Framework**: React 18
- **Routing**: React Router v6
- **Styling**: TailwindCSS
- **State Management**: Redux Toolkit
- **HTTP Client**: Axios
- **Notifications**: React Toastify
- **Build Tool**: Create React App

## Project Structure

```
frontend/
├── src/
│   ├── components/     # Reusable UI components
│   ├── pages/         # Page components
│   ├── features/      # Redux slices
│   ├── context/       # React context providers
│   ├── services/      # API services
│   ├── App.js         # Main app component
│   ├── index.js       # App entry point
│   ├── store.js       # Redux store configuration
│   └── index.css      # Global styles
├── public/            # Static assets
├── .env              # Environment variables
└── package.json      # Dependencies
```

## Pages

- **Login**: User authentication
- **Register**: User registration
- **Dashboard**: Personalized dashboard based on user role
- **Jobs**: Job listings with search and filters
- **JobDetails**: Detailed job view with application form
- **RecruiterPanel**: Job management for recruiters
- **AdminPanel**: Admin controls (placeholder)
- **NotFound**: 404 error page

## Components

- **Navbar**: Navigation with role-based menu items
- **ProtectedRoute**: Route protection based on authentication and roles

## State Management

### Redux Slices

- **authSlice**: Authentication state and actions
- **jobsSlice**: Job listings and management
- **applicationsSlice**: Application tracking

### Context

- **AuthContext**: Authentication context provider

## API Integration

- Centralized API configuration in `services/api.js`
- Automatic token attachment to requests
- Response interceptors for error handling
- Base URL configuration via environment variables

## Installation

1. **Navigate to frontend directory**
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   - Copy `.env` file and update API URL if needed:
   ```bash
   cp .env .env.local
   ```

4. **Start development server**
   ```bash
   npm start
   ```

The app will run on `http://localhost:3000`

## Available Scripts

- `npm start` - Start development server
- `npm build` - Build for production
- `npm test` - Run tests
- `npm eject` - Eject from Create React App

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `REACT_APP_API_URL` | Backend API URL | http://localhost:5000/api |

## Styling

- **TailwindCSS**: Utility-first CSS framework
- **Responsive**: Mobile-first responsive design
- **Custom Classes**: Additional utility classes in `index.css`

## Authentication Flow

1. User logs in/registers
2. JWT token stored in localStorage
3. Token automatically attached to API requests
4. Protected routes check authentication and roles
5. Automatic logout on token expiry

## Role-Based Features

### Candidate
- Browse and search jobs
- Apply for positions
- Track application status
- Update profile

### Recruiter
- Post new jobs
- Manage existing jobs
- Review applications
- Update application status

### Admin
- User management
- Job moderation
- Platform statistics
- System configuration

## Development

### Code Quality

- Component-based architecture
- Reusable components
- Consistent naming conventions
- Error boundaries
- Loading states

### Performance

- Lazy loading for routes
- Optimized re-renders with Redux
- Efficient API calls
- Image optimization

## Contributing

1. Follow React best practices
2. Use functional components with hooks
3. Implement proper error handling
4. Add loading states for async operations
5. Test components and functionality

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is licensed under the ISC License.