import { useEffect, useState } from "react";
import axiosClient from "../services/axiosClient";
import ComplaintCard from "./ComplaintCard";

function PublicIncidentBoard() {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);

  const [category, setCategory] = useState("");
  const [status, setStatus] = useState("");

  useEffect(() => {
    fetchComplaints();
  }, []);

  const fetchComplaints = async () => {
    try {
      const response = await axiosClient.get("/complaintproblem/all");

      // Change this to response.data.complaints
      // if your backend returns { complaints: [...] }
      setComplaints(response.data);
    } catch (error) {
      console.error("Error fetching complaints:", error);
    } finally {
      setLoading(false);
    }
  };

  const filteredComplaints = complaints.filter((complaint) => {
    const categoryMatch =
      !category || complaint.category === category;

    const statusMatch =
      !status || complaint.status === status;

    return categoryMatch && statusMatch;
  });

  if (loading) {
    return (
      <section className="py-20 bg-base-200">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <span className="loading loading-spinner loading-lg"></span>
          <p className="mt-4 text-lg">Loading complaints...</p>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 bg-base-200">
      <div className="max-w-7xl mx-auto px-4">
        <div className="bg-base-100 rounded-[40px] p-10 shadow">

          {/* Header */}
          <div className="flex flex-col md:flex-row justify-between items-center mb-10">

            <div>
              <h2 className="text-4xl font-bold">
                Public Incident Board
              </h2>

              <p className="text-gray-500 mt-2">
                View civic issues reported by citizens
              </p>
            </div>

            {/* Filters */}
            <div className="flex gap-3 mt-5 md:mt-0">

              <select
                className="select select-bordered"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                <option value="">All Categories</option>
                <option value="road">Road</option>
                <option value="water">Water</option>
                <option value="garbage">Garbage</option>
                <option value="streetlight">Streetlight</option>
                <option value="electricity">Electricity</option>
              </select>

              <select
                className="select select-bordered"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
              >
                <option value="">All Status</option>
                <option value="not_solved">Not Solved</option>
                <option value="in_progress">In Progress</option>
                <option value="solved">Solved</option>
              </select>

            </div>

          </div>

          {/* Complaint Cards */}
          <div className="grid md:grid-cols-2 gap-6">

            {filteredComplaints.length > 0 ? (
              filteredComplaints.map((complaint) => (
                <ComplaintCard
                  key={complaint._id}
                  complaint={complaint}
                />
              ))
            ) : (
              <div className="col-span-2 text-center py-10">
                <h3 className="text-xl font-semibold">
                  No complaints found
                </h3>

                <p className="text-gray-500 mt-2">
                  Try changing the filters or wait for new reports.
                </p>
              </div>
            )}

          </div>

        </div>
      </div>
    </section>
  );
}

export default PublicIncidentBoard;