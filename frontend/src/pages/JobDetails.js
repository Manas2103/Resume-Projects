import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { fetchJobById, clearCurrentJob } from '../features/jobsSlice';
import { applyForJob } from '../features/applicationsSlice';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';

const JobDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user } = useAuth();
  const { currentJob, isLoading, error } = useSelector((state) => state.jobs);
  const { isLoading: applyLoading } = useSelector((state) => state.applications);
  const [showApplyForm, setShowApplyForm] = useState(false);
  const [applicationData, setApplicationData] = useState({
    resumeLink: '',
    coverLetter: '',
  });

  useEffect(() => {
    if (id) {
      dispatch(fetchJobById(id));
    }

    return () => {
      dispatch(clearCurrentJob());
    };
  }, [dispatch, id]);

  useEffect(() => {
    if (error) {
      toast.error(error);
    }
  }, [error]);

  const handleApply = () => {
    if (user?.role !== 'candidate') {
      toast.error('Only candidates can apply for jobs');
      return;
    }
    setShowApplyForm(true);
  };

  const handleApplicationSubmit = (e) => {
    e.preventDefault();
    dispatch(applyForJob({ jobId: id, ...applicationData }))
      .unwrap()
      .then(() => {
        toast.success('Application submitted successfully!');
        setShowApplyForm(false);
        setApplicationData({ resumeLink: '', coverLetter: '' });
      })
      .catch((error) => {
        toast.error(error);
      });
  };

  const handleInputChange = (e) => {
    setApplicationData({
      ...applicationData,
      [e.target.name]: e.target.value,
    });
  };

  if (isLoading) {
    return (
      <div className="flex justify-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!currentJob) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 text-lg">Job not found</p>
        <button
          onClick={() => navigate('/jobs')}
          className="mt-4 text-blue-600 hover:text-blue-500"
        >
          Back to jobs
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="bg-white shadow rounded-lg">
        <div className="px-4 py-5 sm:p-6">
          {/* Job Header */}
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-gray-900">{currentJob.title}</h1>
            <div className="mt-2 flex items-center text-sm text-gray-500">
              <span className="font-medium">
                {currentJob.company?.name || currentJob.recruiterId?.name}
              </span>
              <span className="mx-2">•</span>
              <span>{currentJob.location}</span>
              <span className="mx-2">•</span>
              <span>{currentJob.jobType}</span>
            </div>
          </div>

          {/* Job Details Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-3">Job Details</h3>
              <dl className="space-y-3">
                <div>
                  <dt className="text-sm font-medium text-gray-500">Experience Required</dt>
                  <dd className="text-sm text-gray-900">{currentJob.experienceRequired}</dd>
                </div>
                {currentJob.salaryRange?.min && (
                  <div>
                    <dt className="text-sm font-medium text-gray-500">Salary Range</dt>
                    <dd className="text-sm text-gray-900">
                      ${currentJob.salaryRange.min.toLocaleString()} - ${currentJob.salaryRange.max.toLocaleString()}
                      {currentJob.salaryRange.currency && ` ${currentJob.salaryRange.currency}`}
                    </dd>
                  </div>
                )}
                <div>
                  <dt className="text-sm font-medium text-gray-500">Posted</dt>
                  <dd className="text-sm text-gray-900">
                    {new Date(currentJob.createdAt).toLocaleDateString()}
                  </dd>
                </div>
              </dl>
            </div>

            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-3">Skills Required</h3>
              <div className="flex flex-wrap gap-2">
                {currentJob.skills.map((skill, index) => (
                  <span
                    key={index}
                    className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Job Description */}
          <div className="mb-6">
            <h3 className="text-lg font-medium text-gray-900 mb-3">Job Description</h3>
            <div className="prose max-w-none">
              <p className="text-gray-700 whitespace-pre-line">{currentJob.description}</p>
            </div>
          </div>

          {/* Company Info */}
          {currentJob.company && (
            <div className="mb-6">
              <h3 className="text-lg font-medium text-gray-900 mb-3">About the Company</h3>
              <div className="bg-gray-50 rounded-lg p-4">
                <h4 className="font-medium text-gray-900">{currentJob.company.name}</h4>
                {currentJob.company.website && (
                  <p className="text-sm text-blue-600 mt-1">
                    <a href={currentJob.company.website} target="_blank" rel="noopener noreferrer">
                      {currentJob.company.website}
                    </a>
                  </p>
                )}
              </div>
            </div>
          )}

          {/* Apply Button */}
          {user?.role === 'candidate' && (
            <div className="flex justify-center">
              <button
                onClick={handleApply}
                className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              >
                Apply for this Job
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Application Form Modal */}
      {showApplyForm && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
            <div className="mt-3">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Apply for {currentJob.title}</h3>
              <form onSubmit={handleApplicationSubmit}>
                <div className="mb-4">
                  <label htmlFor="resumeLink" className="block text-sm font-medium text-gray-700">
                    Resume Link *
                  </label>
                  <input
                    type="url"
                    name="resumeLink"
                    id="resumeLink"
                    required
                    className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                    placeholder="https://example.com/resume.pdf"
                    value={applicationData.resumeLink}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="mb-4">
                  <label htmlFor="coverLetter" className="block text-sm font-medium text-gray-700">
                    Cover Letter
                  </label>
                  <textarea
                    name="coverLetter"
                    id="coverLetter"
                    rows={4}
                    className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                    placeholder="Tell us why you're interested in this position..."
                    value={applicationData.coverLetter}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="flex justify-end space-x-3">
                  <button
                    type="button"
                    onClick={() => setShowApplyForm(false)}
                    className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 border border-gray-300 rounded-md hover:bg-gray-200"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={applyLoading}
                    className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700 disabled:opacity-50"
                  >
                    {applyLoading ? 'Submitting...' : 'Submit Application'}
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

export default JobDetails;