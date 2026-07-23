import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosClient from "../services/axiosClient";

// CREATE COMPLAINT
export const createComplaint = createAsyncThunk(
  "complaint/create",
  async (complaintData, { rejectWithValue }) => {
    try {
      const { data } = await axiosClient.post(
        "/complaintproblem/create",
        complaintData
      );

      return data.complaint;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.error || "Failed to create complaint"
      );
    }
  }
);

// GET MY COMPLAINTS
export const getMyComplaints = createAsyncThunk(
  "complaint/getMyComplaints",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await axiosClient.get(
        "/complaintproblem/my"
      );

      return data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.error || "Failed to fetch complaints"
      );
    }
  }
);

// UPDATE COMPLAINT
export const updateComplaint = createAsyncThunk(
  "complaint/update",
  async ({ id, complaintData }, { rejectWithValue }) => {
    try {
      const { data } = await axiosClient.put(
        `/complaintproblem/${id}`,
        complaintData
      );

      return data.complaint;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.error || "Failed to update complaint"
      );
    }
  }
);

// DELETE COMPLAINT
export const deleteComplaint = createAsyncThunk(
  "complaint/delete",
  async (id, { rejectWithValue }) => {
    try {
      await axiosClient.delete(
        `/complaintproblem/${id}`
      );

      return id;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.error || "Failed to delete complaint"
      );
    }
  }
);

const complaintSlice = createSlice({
  name: "complaint",

  initialState: {
    complaints: [],
    loading: false,
    error: null,
  },

  reducers: {},

  extraReducers: (builder) => {
    builder

      // GET COMPLAINTS
      .addCase(getMyComplaints.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(getMyComplaints.fulfilled, (state, action) => {
        state.loading = false;
        state.complaints = action.payload;
      })

      .addCase(getMyComplaints.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // CREATE COMPLAINT
      .addCase(createComplaint.fulfilled, (state, action) => {
        state.complaints.unshift(action.payload);
      })

      // UPDATE COMPLAINT
      .addCase(updateComplaint.fulfilled, (state, action) => {

        const index = state.complaints.findIndex(
          (complaint) =>
            complaint._id === action.payload._id
        );

        if (index !== -1) {
          state.complaints[index] = action.payload;
        }
      })

      // DELETE COMPLAINT
      .addCase(deleteComplaint.fulfilled, (state, action) => {

        state.complaints = state.complaints.filter(
          (complaint) =>
            complaint._id !== action.payload
        );
      });
  },
});

export default complaintSlice.reducer;