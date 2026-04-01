import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Async thunks
export const applyForJob = createAsyncThunk(
  'applications/applyForJob',
  async (applicationData, { rejectWithValue }) => {
    try {
      const response = await axios.post(`${API_URL}/applications`, applicationData);
      return response.data.data;
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to apply for job';
      return rejectWithValue(message);
    }
  }
);

export const fetchMyApplications = createAsyncThunk(
  'applications/fetchMyApplications',
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${API_URL}/applications/my-applications`);
      return response.data.data;
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to fetch applications';
      return rejectWithValue(message);
    }
  }
);

export const updateApplicationStatus = createAsyncThunk(
  'applications/updateApplicationStatus',
  async ({ applicationId, status, notes }, { rejectWithValue }) => {
    try {
      const response = await axios.put(`${API_URL}/applications/${applicationId}/status`, {
        status,
        notes,
      });
      return response.data.data;
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to update application status';
      return rejectWithValue(message);
    }
  }
);

export const withdrawApplication = createAsyncThunk(
  'applications/withdrawApplication',
  async (applicationId, { rejectWithValue }) => {
    try {
      await axios.delete(`${API_URL}/applications/${applicationId}`);
      return applicationId;
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to withdraw application';
      return rejectWithValue(message);
    }
  }
);

// Initial state
const initialState = {
  applications: [],
  currentApplication: null,
  isLoading: false,
  error: null,
};

// Applications slice
const applicationsSlice = createSlice({
  name: 'applications',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    setCurrentApplication: (state, action) => {
      state.currentApplication = action.payload;
    },
    clearCurrentApplication: (state) => {
      state.currentApplication = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Apply for Job
      .addCase(applyForJob.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(applyForJob.fulfilled, (state, action) => {
        state.isLoading = false;
        state.applications.unshift(action.payload);
        state.error = null;
      })
      .addCase(applyForJob.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      // Fetch My Applications
      .addCase(fetchMyApplications.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchMyApplications.fulfilled, (state, action) => {
        state.isLoading = false;
        state.applications = action.payload;
        state.error = null;
      })
      .addCase(fetchMyApplications.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      // Update Application Status
      .addCase(updateApplicationStatus.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(updateApplicationStatus.fulfilled, (state, action) => {
        state.isLoading = false;
        const index = state.applications.findIndex(app => app._id === action.payload._id);
        if (index !== -1) {
          state.applications[index] = action.payload;
        }
        state.error = null;
      })
      .addCase(updateApplicationStatus.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      // Withdraw Application
      .addCase(withdrawApplication.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(withdrawApplication.fulfilled, (state, action) => {
        state.isLoading = false;
        state.applications = state.applications.filter(app => app._id !== action.payload);
        state.error = null;
      })
      .addCase(withdrawApplication.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });
  },
});

export const { clearError, setCurrentApplication, clearCurrentApplication } = applicationsSlice.actions;
export default applicationsSlice.reducer;