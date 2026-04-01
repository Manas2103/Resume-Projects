import React from 'react';

const AdminPanel = () => {
  // This is a placeholder for the admin panel
  // In a real application, you would have admin-specific slices and actions

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Admin Panel</h1>
        <p className="mt-2 text-gray-600">Manage users, jobs, and platform settings</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* User Management */}
        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-blue-500 rounded-md flex items-center justify-center">
                  <span className="text-white text-sm font-medium">U</span>
                </div>
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">User Management</dt>
                  <dd className="text-lg font-medium text-gray-900">Manage users and roles</dd>
                </dl>
              </div>
            </div>
            <div className="mt-5">
              <button className="w-full bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700">
                View Users
              </button>
            </div>
          </div>
        </div>

        {/* Job Management */}
        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-green-500 rounded-md flex items-center justify-center">
                  <span className="text-white text-sm font-medium">J</span>
                </div>
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">Job Management</dt>
                  <dd className="text-lg font-medium text-gray-900">Oversee job listings</dd>
                </dl>
              </div>
            </div>
            <div className="mt-5">
              <button className="w-full bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700">
                View Jobs
              </button>
            </div>
          </div>
        </div>

        {/* Platform Stats */}
        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-purple-500 rounded-md flex items-center justify-center">
                  <span className="text-white text-sm font-medium">S</span>
                </div>
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">Platform Statistics</dt>
                  <dd className="text-lg font-medium text-gray-900">View analytics</dd>
                </dl>
              </div>
            </div>
            <div className="mt-5">
              <button className="w-full bg-purple-600 text-white px-4 py-2 rounded-md hover:bg-purple-700">
                View Stats
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 bg-white shadow rounded-lg">
        <div className="px-4 py-5 sm:p-6">
          <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">Recent Activity</h3>
          <div className="text-center py-8">
            <p className="text-gray-500">Admin features would be implemented here</p>
            <p className="text-sm text-gray-400 mt-2">
              This includes user management, job moderation, and platform analytics
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;