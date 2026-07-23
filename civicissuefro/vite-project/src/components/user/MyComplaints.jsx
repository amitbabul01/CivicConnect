import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import ComplaintItem from "./ComplaintItem";
import { getMyComplaints } from "../../redux/complaintSlice";

function MyComplaints() {

  const dispatch = useDispatch();

  const {
    complaints,
    loading,
    error
  } = useSelector((state) => state.complaint);

  useEffect(() => {
    dispatch(getMyComplaints());
  }, [dispatch]);

  return (
    <div className="bg-white border border-slate-200 rounded-[28px] p-8 shadow-sm">

      <div className="flex items-center justify-between">

        <div>

          <h2 className="text-3xl font-bold text-slate-900">
            My Submitted Incidents
          </h2>

          <p className="text-slate-500">
            Track stages and withdraw active files
          </p>

        </div>

        <div className="bg-slate-100 px-4 py-2 rounded-full text-slate-600 font-medium">
          {complaints.length} Cases
        </div>

      </div>

      <div className="border-b border-slate-200 my-6"></div>

      {loading && (
        <p className="text-center text-slate-500">
          Loading complaints...
        </p>
      )}

      {error && (
        <p className="text-center text-red-500">
          {error}
        </p>
      )}

      {!loading && complaints.length === 0 && (
        <p className="text-center text-slate-500 py-10">
          No complaints submitted yet.
        </p>
      )}

      <div className="space-y-5 max-h-[700px] overflow-y-auto">

        {complaints.map((complaint) => (
          <ComplaintItem
            key={complaint._id}
            complaint={complaint}
          />
        ))}

      </div>

    </div>
  );
}

export default MyComplaints;