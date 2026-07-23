import {
  createSlice,
  createAsyncThunk
} from "@reduxjs/toolkit";

import axiosClient from "../services/axiosClient";

/* ==========================
   GET ASSIGNED COMPLAINTS
========================== */

export const getAssignedComplaints =
  createAsyncThunk(
    "admin/getAssignedComplaints",
    async (_, { rejectWithValue }) => {
      try {

        const response =
          await axiosClient.get(
            "/complaintproblem/admin/assigned"
          );

        return response.data;

      } catch (error) {

        return rejectWithValue(
          error.response?.data ||
          error.message
        );
      }
    }
  );

/* ==========================
   UPDATE STATUS
========================== */

export const updateComplaintStatus =
  createAsyncThunk(
    "admin/updateComplaintStatus",
    async (
      { id, status, adminRemark },
      { rejectWithValue }
    ) => {
      try {

        const response =
          await axiosClient.patch(
            `/complaintproblem/admin/${id}/status`,
            {
              status,
              adminRemark,
            }
          );

        return response.data.complaint;

      } catch (error) {

        return rejectWithValue(
          error.response?.data ||
          error.message
        );
      }
    }
  );

const adminSlice = createSlice({
  name: "admin",

  initialState: {
    complaints: [],
    loading: false,
    error: null,
  },

  reducers: {},

  extraReducers: (builder) => {

    builder

      /* GET ASSIGNED */

      .addCase(
        getAssignedComplaints.pending,
        (state) => {
          state.loading = true;
        }
      )

      .addCase(
        getAssignedComplaints.fulfilled,
        (state, action) => {
          state.loading = false;
          state.complaints = action.payload;
        }
      )

      .addCase(
        getAssignedComplaints.rejected,
        (state, action) => {
          state.loading = false;
          state.error = action.payload;
        }
      )

      /* UPDATE STATUS */

      .addCase(
        updateComplaintStatus.fulfilled,
        (state, action) => {

          const index =
            state.complaints.findIndex(
              (c) =>
                c._id === action.payload._id
            );

          if (index !== -1) {
            state.complaints[index] =
              action.payload;
          }
        }
      );
  },
});

export default adminSlice.reducer;