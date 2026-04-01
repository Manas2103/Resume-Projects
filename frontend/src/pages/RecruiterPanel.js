import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchMyJobs, deleteJob, fetchJobApplications } from '../features/jobsSlice';
import { updateApplicationStatus } from '../features/applicationsSlice';
import { toast } from 'react-toastify';

const RecruiterPanel = () => {
  const dispatch = useDispatch();
  const { myJobs, jobApplications, isLoading, error } = useSelector((state) => state.jobs);
  const [selectedJob, setSelectedJob] = useState(null);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [jobForm, setJobForm] = useState({
    title: '',
    description: '',
    skills: '',
    salaryRange: { min: '', max: '', currency: 'USD' },
    location: '',
    experienceRequired: 'Entry Level',
    jobType: 'Full-time',
    company: { name: '', website: '', logo: '' },
  });

  useEffect(() => {
    dispatch(fetchMyJobs());
  }, [dispatch]);

  useEffect(() => {
    if (error) {
      toast.error(error);
    }
  }, [error]);

  const handleViewApplications = (jobId) => {
    dispatch(fetchJobApplications(jobId));
    setSelectedJob(jobId);
  };

  const handleStatusUpdate = (applicationId, status, notes = '') => {
    dispatch(updateApplicationStatus({ applicationId, status, notes }))
      .unwrap()
      .then(() => {
        toast.success('Application status updated');
        // Refresh applications
        if (selectedJob) {
          dispatch(fetchJobApplications(selectedJob));
        }
      })
      .catch((error) => {
        toast.error(error);
      });
  };

  const handleDeleteJob = (jobId) => {
    if (window.confirm('Are you sure you want to delete this job?')) {
      dispatch(deleteJob(jobId))
        .unwrap()
        .then(() => {
          toast.success('Job deleted successfully');
        })
        .catch((error) => {
          toast.error(error);
        });
    }
  };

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
        <h1 className="text-3xl font-bold text-gray-900">Recruiter Panel</h1>
        <p className="mt-2 text-gray-600">Manage your job postings and applications</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Jobs List */}
        <div className="lg:col-span-2">
          <div className="bg-white shadow rounded-lg">
            <div className="px-4 py-5 sm:p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg leading-6 font-medium text-gray-900">My Jobs</h3>
                <button
                  onClick={() => setShowCreateForm(true)}
                  className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
                >
                  Post New Job
                </button>
              </div>

              {isLoading ? (
                <div className="flex justify-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                </div>
              ) : myJobs.length > 0 ? (
                <div className="space-y-4">
                  {myJobs.map((job) => (
                    <div key={job._id} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="text-sm font-medium text-gray-900">{job.title}</h4>
                          <p className="text-sm text-gray-500">{job.location} • {job.applicationCount} applications</p>
                        </div>
                        <div className="flex space-x-2">
                          <button
                            onClick={() => handleViewApplications(job._id)}
                            className="inline-flex items-center px-3 py-1 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
                          >
                            View Applications
                          </button>
                          <button
                            onClick={() => handleDeleteJob(job._id)}
                            className="inline-flex items-center px-3 py-1 border border-red-300 shadow-sm text-sm leading-4 font-medium rounded-md text-red-700 bg-white hover:bg-red-50"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 text-center py-8">No jobs posted yet</p>
              )}
            </div>
          </div>
        </div>

        {/* Applications Panel */}
        <div>
          <div className="bg-white shadow rounded-lg">
            <div className="px-4 py-5 sm:p-6">
              <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">
                {selectedJob ? 'Applications' : 'Select a job to view applications'}
              </h3>

              {selectedJob && jobApplications[selectedJob] ? (
                <div className="space-y-4">
                  {jobApplications[selectedJob].map((application) => (
                    <div key={application._id} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="text-sm font-medium text-gray-900">
                          {application.candidateId.name}
                        </h4>
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(application.status)}`}>
                          {application.status}
                        </span>
                      </div>
                      <p className="text-sm text-gray-500 mb-2">{application.candidateId.email}</p>
                      <div className="flex space-x-2">
                        <button
                          onClick={() => handleStatusUpdate(application._id, 'Shortlisted')}
                          className="inline-flex items-center px-2 py-1 border border-yellow-300 shadow-sm text-xs leading-4 font-medium rounded-md text-yellow-700 bg-white hover:bg-yellow-50"
                        >
                          Shortlist
                        </button>
                        <button
                          onClick={() => handleStatusUpdate(application._id, 'Rejected')}
                          className="inline-flex items-center px-2 py-1 border border-red-300 shadow-sm text-xs leading-4 font-medium rounded-md text-red-700 bg-white hover:bg-red-50"
                        >
                          Reject
                        </button>
                        <button
                          onClick={() => handleStatusUpdate(application._id, 'Interview')}
                          className="inline-flex items-center px-2 py-1 border border-purple-300 shadow-sm text-xs leading-4 font-medium rounded-md text-purple-700 bg-white hover:bg-purple-50"
                        >
                          Interview
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : selectedJob ? (
                <div className="flex justify-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                </div>
              ) : (
                <p className="text-gray-500 text-center py-8">Select a job to view applications</p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Create Job Modal */}
      {showCreateForm && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-full max-w-2xl shadow-lg rounded-md bg-white">
            <div className="mt-3">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Post New Job</h3>
              <form onSubmit={(e) => {
                e.preventDefault();
                // Handle job creation
                setShowCreateForm(false);
              }}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Job Title</label>
                    <input
                      type="text"
                      required
                      className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                      value={jobForm.title}
                      onChange={(e) => setJobForm({...jobForm, title: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Location</label>
                    <input
                      type="text"
                      required
                      className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                      value={jobForm.location}
                      onChange={(e) => setJobForm({...jobForm, location: e.target.value})}
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700">Description</label>
                    <textarea
                      rows={4}
                      required
                      className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                      value={jobForm.description}
                      onChange={(e) => setJobForm({...jobForm, description: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Skills (comma-separated)</label>
                    <input
                      type="text"
                      className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                      value={jobForm.skills}
                      onChange={(e) => setJobForm({...jobForm, skills: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Experience Required</label>
                    <select
                      className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                      value={jobForm.experienceRequired}
                      onChange={(e) => setJobForm({...jobForm, experienceRequired: e.target.value})}
                    >
                      <option value="Entry Level">Entry Level</option>
                      <option value="1-3 years">1-3 years</option>
                      <option value="3-5 years">3-5 years</option>
                      <option value="5-10 years">5-10 years</option>
                      <option value="10+ years">10+ years</option>
                    </select>
                  </div>
                </div>
                <div className="flex justify-end space-x-3 mt-6">
                  <button
                    type="button"
                    onClick={() => setShowCreateForm(false)}
                    className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 border border-gray-300 rounded-md hover:bg-gray-200"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700"
                  >
                    Post Job
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RecruiterPanel;