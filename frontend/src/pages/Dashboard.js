import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useAuth } from '../context/AuthContext';
import { fetchJobs, clearError } from '../features/jobsSlice';
import { fetchMyApplications } from '../features/applicationsSlice';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';

const Dashboard = () => {
  const { user } = useAuth();
  const dispatch = useDispatch();
  const { jobs, isLoading: jobsLoading, error: jobsError } = useSelector((state) => state.jobs);
  const { applications, isLoading: appsLoading, error: appsError } = useSelector((state) => state.applications);

  useEffect(() => {
    // Fetch recent jobs
    dispatch(fetchJobs({ limit: 5 }));

    // Fetch user's applications if candidate
    if (user?.role === 'candidate') {
      dispatch(fetchMyApplications());
    }
  }, [dispatch, user]);

  useEffect(() => {
    if (jobsError) {
      toast.error(jobsError);
      dispatch(clearError());
    }
    if (appsError) {
      toast.error(appsError);
      dispatch(clearError());
    }
  }, [jobsError, appsError, dispatch]);

  const getStatusColor = (status) => {
    switch (status) {
      case 'Applied':
        return 'bg-blue-100 text-blue-800';
      case 'Shortlisted':
        return 'bg-yellow-100 text-yellow-800';
      case 'Interview':
        return 'bg-purple-100 text-purple-800';
      case 'Rejected':
        return 'bg-red-100 text-red-800';
      case 'Hired':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          Welcome back, {user?.name}!
        </h1>
        <p className="mt-2 text-gray-600">
          {user?.role === 'candidate' && 'Find your dream job and track your applications.'}
          {user?.role === 'recruiter' && 'Manage your job postings and review applications.'}
          {user?.role === 'admin' && 'Oversee the platform and manage users.'}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Jobs */}
        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="px-4 py-5 sm:p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg leading-6 font-medium text-gray-900">
                Recent Job Postings
              </h3>
              <Link
                to="/jobs"
                className="text-blue-600 hover:text-blue-500 text-sm font-medium"
              >
                View all →
              </Link>
            </div>

            {jobsLoading ? (
              <div className="flex justify-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
              </div>
            ) : jobs.length > 0 ? (
              <div className="space-y-4">
                {jobs.slice(0, 5).map((job) => (
                  <div key={job._id} className="border-b border-gray-200 pb-4 last:border-b-0">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="text-sm font-medium text-gray-900">
                          <Link
                            to={`/jobs/${job._id}`}
                            className="hover:text-blue-600"
                          >
                            {job.title}
                          </Link>
                        </h4>
                        <p className="text-sm text-gray-500">
                          {job.company?.name || job.recruiterId?.name} • {job.location}
                        </p>
                      </div>
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                        {job.experienceRequired}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-center py-8">No jobs available</p>
            )}
          </div>
        </div>

        {/* My Applications (for candidates) */}
        {user?.role === 'candidate' && (
          <div className="bg-white overflow-hidden shadow rounded-lg">
            <div className="px-4 py-5 sm:p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg leading-6 font-medium text-gray-900">
                  My Applications
                </h3>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                  {applications.length} total
                </span>
              </div>

              {appsLoading ? (
                <div className="flex justify-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                </div>
              ) : applications.length > 0 ? (
                <div className="space-y-4">
                  {applications.slice(0, 5).map((application) => (
                    <div key={application._id} className="border-b border-gray-200 pb-4 last:border-b-0">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="text-sm font-medium text-gray-900">
                            {application.jobId?.title}
                          </h4>
                          <p className="text-sm text-gray-500">
                            {application.jobId?.company?.name || application.jobId?.recruiterId?.name}
                          </p>
                        </div>
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(application.status)}`}>
                          {application.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <p className="text-gray-500 mb-4">No applications yet</p>
                  <Link
                    to="/jobs"
                    className="text-blue-600 hover:text-blue-500 text-sm font-medium"
                  >
                    Browse jobs →
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Quick Actions (for recruiters) */}
        {user?.role === 'recruiter' && (
          <div className="bg-white overflow-hidden shadow rounded-lg">
            <div className="px-4 py-5 sm:p-6">
              <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">
                Quick Actions
              </h3>
              <div className="space-y-3">
                <Link
                  to="/recruiter"
                  className="block w-full bg-blue-600 text-white text-center px-4 py-2 rounded-md hover:bg-blue-700"
                >
                  Manage My Jobs
                </Link>
                <Link
                  to="/jobs"
                  className="block w-full bg-green-600 text-white text-center px-4 py-2 rounded-md hover:bg-green-700"
                >
                  Post New Job
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* Admin Stats (for admin) */}
        {user?.role === 'admin' && (
          <div className="bg-white overflow-hidden shadow rounded-lg">
            <div className="px-4 py-5 sm:p-6">
              <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">
                Platform Overview
              </h3>
              <Link
                to="/admin"
                className="block w-full bg-purple-600 text-white text-center px-4 py-2 rounded-md hover:bg-purple-700"
              >
                View Admin Panel
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;